"""Build only the reviewed files. Run with python3 build-chatgpt.py."""
import json
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

root = Path(__file__).resolve().parent
package = root / 'chatgpt-plugin'
config = json.loads((package / '.mcp.json').read_text())
hermes = json.loads((root / 'hermes-plugin/mcp.json').read_text())
auth = config['mcpServers']['farmdash'].pop('extensions')
hermes.pop('$schema')
hermes['mcpServers']['farmdash'].pop('type')
if auth != {'com.openai': {'auth': {'type': 'none'}}} or config != hermes:
    raise ValueError('Review MCP configuration against Hermes before packaging')
if config['mcpServers']['farmdash']['url'] != 'https://www.farmdash.one/api/mcp?profile=public-research':
    raise ValueError('Expected the public research profile')
metadata = json.loads((package / '.codex-plugin/plugin.json').read_text())
review = metadata['extensions']['com.openai']['review']['test_cases']
inventory = json.loads((root / 'hermes-plugin/contracts/tool-inventory.json').read_text())
tools = {tool['name'] for tool in inventory['tools'] if tool['exposed']}
if tools != {'get_chain_breakdown', 'get_protocol_metadata', 'get_token_prices', 'get_trail_heat'}:
    raise ValueError('Unexpected public tool inventory')
if metadata['mcpServers'] != './.mcp.json' or metadata['extensions']['com.openai']['review']['commerce'] is not False:
    raise ValueError('Expected only the research server and no commerce')
if len(review['positive']) != 5 or len(review['negative']) != 3 or {
    case['tools_triggered'] for case in review['positive']
} != set(tools):
    raise ValueError('Check review case coverage')
files = {name: package / name for name in (
    '.codex-plugin/plugin.json', '.mcp.json', 'skills/farmdash-research/SKILL.md'
)}
files['assets/icon.png'] = package / 'assets/icon.png'
with ZipFile('FarmDash-ChatGPT.zip', 'w') as archive:
    for name, path in files.items():
        archive.writestr(ZipInfo(name), path.read_bytes(), compress_type=ZIP_DEFLATED)
