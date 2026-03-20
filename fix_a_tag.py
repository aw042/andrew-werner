content = open('src/components/reflections.tsx').read()
content = content.replace(
    '<a href="https://en.wikipedia.org/wiki/Jersey">Jersey’s <a href=',
    '<a href="https://en.wikipedia.org/wiki/Jersey">Jersey’s</a> <a href='
)
open('src/components/reflections.tsx', 'w').write(content)
print("Fixed unmatched link tag")
