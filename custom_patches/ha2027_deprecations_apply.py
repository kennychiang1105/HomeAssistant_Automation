"""HA 2027 棄用項目本機補丁（opencwb／tapo／line_bot／terncy）。可重複執行（已改過的不會重改）。"""
import os, re, shutil, subprocess, datetime
CC = '/homeassistant/custom_components'
OUT = '/homeassistant/custom_patches/ha2027_deprecations'
os.makedirs(OUT, exist_ok=True)
stamp = datetime.date.today().strftime('%Y%m%d')
edits = {
    'opencwb/config_flow.py': [(r'\n\s*CONNECTION_CLASS = config_entries\.CONN_CLASS_CLOUD_POLL\n', '\n')],
    'tapo/config_flow.py': [(r'\n\s*CONNECTION_CLASS = config_entries\.CONN_CLASS_LOCAL_POLL\n', '\n')],
    'line_bot/config_flow.py': [(r'\n\s*CONN_CLASS_LOCAL_PUSH,\n', '\n'), (r'\n\s*CONNECTION_CLASS = CONN_CLASS_LOCAL_PUSH\n', '\n')],
    'terncy/config_flow.py': [(r'\n\s*CONNECTION_CLASS = config_entries\.CONN_CLASS_LOCAL_PUSH\n', '\n')],
    'terncy/hass/entity_descriptions.py': [(r'import StateType, UndefinedType', 'import StateType, Undefined'), (r'\| UndefinedType \|', '| Undefined |')],
    'terncy/core/gateway.py': [(r'import UNDEFINED\b', 'import Undefined'), (r'\bUNDEFINED\b', 'Undefined')],
    'terncy/climate.py': [(r'_attr_temperature_unit\b', '_attr_native_temperature_unit')],
    'tapo/hub/climate.py': [(r'def current_temperature\(', 'def native_current_temperature('),
                            (r'def target_temperature\(', 'def native_target_temperature('),
                            (r'def temperature_unit\(', 'def native_temperature_unit(')],
}
for rel, subs in edits.items():
    p = os.path.join(CC, rel)
    src = open(p, encoding='utf-8').read()
    new = src
    for a, b in subs:
        new = re.sub(a, b, new)
    if new == src:
        print('unchanged', rel); continue
    bak = p + '.bak_' + stamp
    if not os.path.exists(bak):
        shutil.copy2(p, bak)
    open(p, 'w', encoding='utf-8').write(new)
    d = subprocess.run(['diff', '-u', bak, p], capture_output=True, text=True).stdout
    open(os.path.join(OUT, rel.replace('/', '__') + '.patch'), 'w', encoding='utf-8').write(d)
    print('patched', rel)
