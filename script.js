    }
    readerMessage.textContent = "";
    document.getElementById("chapterPosition").textContent = data.reference || reference;
    document.getElementById("prevChapter").disabled = true;
    document.getElementById("nextChapter").disabled = true;
  } catch (error) {
    readerMessage.textContent = `Passage not found. Try a reference such as John 3:16 or Psalm 23. (${error.message})`;
  }
}
searchForm.addEventListener("submit", event => {
  event.preventDefault();
  searchPassage(passageSearch.value);
});
async function getRandomVerse() {
  try {
    const data = await apiGet(`${API}/data/${TRANSLATION}/random`);
    const verse = data.verse || data;
    document.getElementById("dailyVerse").textContent = `“${(verse.text || "").trim()}”`;
    document.getElementById("dailyReference").textContent = verse.reference || `${verse.book || ""} ${verse.chapter || ""}:${verse.verse || ""}`;
  } catch {
    document.getElementById("dailyVerse").textContent = "“Your word is a lamp to my feet and a light to my path.”";
    document.getElementById("dailyReference").textContent = "Psalm 119:105";
  }
}
document.getElementById("newRandom").addEventListener("click", getRandomVerse);
document.getElementById("randomNav").addEventListener("click", getRandomVerse);
document.getElementById("readerNav").addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
document.getElementById("randomNav").addEventListener("click", () => document.querySelector(".daily-card").scrollIntoView({behavior:"smooth",block:"center"}));

setAuthMode(false);
const activeSession = localStorage.getItem("graceScriptureSession");
if (activeSession) showApp(activeSession);
else getRandomVerse();
