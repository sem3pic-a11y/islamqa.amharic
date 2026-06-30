# ኢስላም ጥያቄና መልስ

በአማርኛ የእስልምና ጥያቄና መልስ ድረ-ገጽ — pure HTML/CSS/JS, no build step, ready for GitHub Pages.

## ይዘት እንዴት መጨመር ይቻላል (How to add content)

1. ` js/data.js` የሚለውን ፋይል ይክፈቱ።
2. በ`CATEGORIES` ውስጥ አዲስ ምድብ ለመጨመር አዲስ object ያክሉ (slug, name, eyebrow, description)።
3. በ`QUESTIONS` ውስጥ አዲስ ጥያቄ ለመጨመር:

```js
{
  id: "fiqh-002",          // unique id
  category: "fiqh",        // must match a category slug
  title: "...",
  summary: "...",
  date: "2026-02-01",
  answer: ["አንቀጽ አንድ...", "አንቀጽ ሁለት..."]
}
```

ምንም ተጨማሪ ፋይል ወይም build tool አያስፈልግም — page reload ካደረጉ በኋላ ይዘቱ ይታያል።

## በ GitHub Pages ላይ ማስቀመጥ (Deploy)

1. ይህን ፎልደር ወደ አዲስ GitHub repository ይስቀሉ (push)።
2. Repository **Settings → Pages** ይሂዱ።
3. Branch: `main`, folder: `/ (root)` ይምረጡ እና Save ያድርጉ።
4. ከጥቂት ደቂቃዎች በኋላ ድረ-ገጹ በ `https://<username>.github.io/<repo-name>/` ይታያል።

## የፋይል መዋቅር

```
index.html        የመነሻ ገጽ
category.html     የምድብ ዝርዝር (?cat=slug)
question.html     የነጠላ ጥያቄ/መልስ ገጽ (?id=question-id)
search.html       የፍለጋ ገጽ (?q=term)
css/style.css     ዲዛይን
js/data.js        ይዘት (ምድቦች እና ጥያቄዎች) — እዚህ ብቻ ያስተካክሉ
js/script.js      የገጽ አሰራር logic
```

## አስፈላጊ ማስታወሻ (Important note)

ይህ ድረ-ገጽ ኦሪጅናል ዲዛይን እና structure ያለው ሲሆን፣ ይዘቱ (ናሙና ጥያቄዎች) placeholder ብቻ ናቸው።
ከመክፈትዎ በፊት በትክክለኛ፣ በሊቃውንት የተረጋገጠ የአማርኛ ይዘት መተካት ያስፈልጋል። ከሌላ ድረ-ገጽ ይዘትን ቀጥታ መገልበጥ የቅጂ መብት ጥሰት ስለሚሆን፣ የራስዎን ትርጉም ወይም ፍቃድ ያለው ይዘት ይጠቀሙ።
