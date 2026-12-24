# 生成 offline-list.json：{"文件路径": [字节数, 指纹前 10 位]}，只看已经提交的 audio/ 和 img/
import json, subprocess
out = subprocess.run(['git', 'ls-tree', '-r', '-l', '-z', 'HEAD', 'audio', 'img'], capture_output=True, check=True).stdout.decode()
d = {}
for x in filter(None, out.split('\0')):
    meta, path = x.split('\t', 1)
    _, _, sha, size = meta.split()
    d[path] = [int(size), sha[:10]]
with open('offline-list.json', 'w', encoding='utf-8') as f:
    f.write('{\n' + ',\n'.join(json.dumps(k, ensure_ascii=False) + ':' + json.dumps(v, separators=(',', ':')) for k, v in sorted(d.items())) + '\n}\n')
