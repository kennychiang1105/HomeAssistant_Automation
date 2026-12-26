"""家裡的 IP 登入失敗不計入封鎖（V1.0.0，2026-12-26）。

HA 內建的 IP 封鎖沒有排除名單。這個整合讓下列來源不計次、也不會被封鎖，其他 IP 照原本的規則處理：
- 本機，以及 HA 主機所在的區域網路（啟動時自動讀取，不寫死網段）
- 家裡目前的外網 IP（讀取 wan_ip_entities 的 ip 屬性，IP 變動會自動跟著變）
登入失敗的紀錄與 HA 通知照常產生。HA 改版若動到封鎖程式，這裡最多是排除失效，封鎖功能不受影響。
"""
from __future__ import annotations

from ipaddress import ip_address, ip_network
import logging

from homeassistant.components import network
from homeassistant.components.http import ban
from homeassistant.core import HomeAssistant
from homeassistant.helpers.typing import ConfigType

DOMAIN = "home_ip_ban_exempt"
_LOGGER = logging.getLogger(__name__)


def _normalize(addr):
    """把 IPv4-mapped IPv6 還原成 IPv4。"""
    return getattr(addr, "ipv4_mapped", None) or addr


def is_home(hass: HomeAssistant, networks: list, wan_entities: list[str], addr) -> bool:
    """判斷來源是不是家裡。"""
    addr = _normalize(addr)
    if addr.is_loopback or any(addr in net for net in networks):
        return True
    for entity_id in wan_entities:
        state = hass.states.get(entity_id)
        try:
            wan = ip_address(str(state.attributes.get("ip"))) if state else None
        except ValueError:
            continue
        if wan is not None and wan.is_global and wan == addr:
            return True
    return False


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """把排除規則掛到 HA 的封鎖功能。"""
    conf = config.get(DOMAIN) or {}
    wan_entities = list(conf.get("wan_ip_entities") or [])
    networks = [
        ip_network(f"{ip['address']}/{ip['network_prefix']}", strict=False)
        for adapter in await network.async_get_adapters(hass)
        for ip in (*adapter["ipv4"], *adapter["ipv6"])
    ]

    manager = hass.http.app.get(ban.KEY_BAN_MANAGER)
    if manager is None:
        _LOGGER.warning("HA 的 IP 封鎖沒有開啟，不需要排除")
        return True

    original_add_ban = manager.async_add_ban

    async def async_add_ban(remote_addr) -> None:
        if is_home(hass, networks, wan_entities, remote_addr):
            _LOGGER.warning("略過封鎖家裡的 IP：%s", remote_addr)
            return
        await original_add_ban(remote_addr)

    manager.async_add_ban = async_add_ban

    # 家裡的 IP 連計次都不做，HA 才不會誤發「已封鎖」通知
    if (original_count := getattr(ban, "_async_count_wrong_login", None)) is None:
        _LOGGER.warning("HA 的計次函式已改名，家裡的 IP 仍不會被封鎖，但可能出現誤報通知")
    else:

        async def async_count_wrong_login(app, hass_, remote_addr) -> bool:
            if is_home(hass, networks, wan_entities, remote_addr):
                return False
            return await original_count(app, hass_, remote_addr)

        ban._async_count_wrong_login = async_count_wrong_login

    _LOGGER.info("已排除 %d 個家裡的網段與 %d 個外網 IP 來源", len(networks), len(wan_entities))
    return True
