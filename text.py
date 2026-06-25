import pandas as pd
import matplotlib.pyplot as plt
df = pd.read_csv('netflix_titles.csv')
df = df.dropna(subset=['type', 'release_year', 'rating', 'country', 'duration'])

type_counts = df['type'].value_counts()

plt.figure(figsize=(6,4))
plt.bar(type_counts.index, type_counts.values, color=['blue', 'orange'])

plt.title('Number of Movies vs TV Shows on Netflix')
plt.xlabel('Type')
plt.ylabel('Count')

plt.tight_layout()
plt.savefig('movies_vs_tvshows.png')

plt.show()