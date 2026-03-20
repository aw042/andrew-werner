with open("src/components/reflections.tsx") as f:
    lines = f.readlines()
    line46 = lines[45] # 0-indexed
    start = max(0, 14660 - 50)
    end = min(len(line46), 14660 + 50)
    print(line46[start:end])
