import re

filepath = 'src/components/reflections.tsx'
with open(filepath, 'r') as f:
    content = f.read()

# Fix 1: Missing quote in URL
content = content.replace('href="https://youtu.be/-zdJ1ubvoXs>', 'href="https://youtu.be/-zdJ1ubvoXs">')

# Fix 2: Unescaped < breaking JSX
content = content.replace('<$100', '&lt;$100')

# Fix 3: Typo <</p>
content = content.replace('<</p>', '</p>')

# Fix 4: Unclosed <br> tags breaking JSX
content = content.replace('<br>', '<br/>')

with open(filepath, 'w') as f:
    f.write(content)

print('Syntax errors fixed.')
