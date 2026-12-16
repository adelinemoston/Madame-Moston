---
---
// GitHub fills this in each time the site rebuilds: every web page and README in the site.
// index.html uses it to give new resources a tile. Nothing here needs editing.
const SITE_FILES = [
{% for f in site.static_files %}{% if f.extname == ".html" or f.extname == ".htm" %}{{ f.path | jsonify }},
{% endif %}{% endfor %}{% for p in site.pages %}{{ p.path | prepend: "/" | jsonify }},
{% endfor %}];
