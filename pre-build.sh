#!/bin/bash
WWW="padavan-ng/trunk/user/www/n56u_ribbon_fixed"
cp material/material.css material/material.js "$WWW/"
find "$WWW" -type f \( -name '*.asp' -o -name '*.htm' \) -print0 |
while IFS= read -r -d '' f; do
  grep -qi '</head>' "$f" && sed -i 's|</head>|<link rel="stylesheet" type="text/css" href="/material.css"><script type="text/javascript" src="/material.js" defer></script></head>|I' "$f"
done
echo "Material You theme installed"
