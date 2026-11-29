// fills the book shelves (the tbr page and the home page) from my open library reading log.
// every <ul data-shelf="..."> gets the books on that shelf. if open library
// is down or the shelf is empty, the books already in the html stay put.

const API = "https://openlibrary.org";
const COVERS = "https://covers.openlibrary.org/b/id/";

// one book as a list item: cover, title that links to open library, author
function bookItem(work) {
  const li = document.createElement("li");
  li.className = "book";

  if (work.cover_id) {
    const img = document.createElement("img");
    img.src = COVERS + work.cover_id + "-M.jpg";
    img.alt = "Cover of " + work.title;
    img.width = 180;
    img.height = 270;
    img.loading = "lazy";
    li.append(img);
  } else {
    // no cover on open library, so the title stands in for it
    const blank = document.createElement("span");
    blank.className = "no-cover";
    blank.setAttribute("aria-hidden", "true");
    blank.textContent = work.title;
    li.append(blank);
  }

  const title = document.createElement("a");
  title.className = "title";
  title.href = API + work.key;
  title.textContent = work.title;

  const author = document.createElement("span");
  author.className = "author";
  author.textContent = (work.author_names || []).join(", ");

  li.append(title, author);
  return li;
}

async function fillShelf(shelf) {
  const url = API + "/people/" + shelf.dataset.user + "/books/" + shelf.dataset.shelf + ".json";
  try {
    const res = await fetch(url);
    if (!res.ok) return;
    const data = await res.json();
    let entries = data.reading_log_entries || [];
    if (entries.length === 0) return;

    // data-limit="1" keeps only the first book (the home page shows just one)
    if (shelf.dataset.limit) entries = entries.slice(0, Number(shelf.dataset.limit));
    shelf.replaceChildren(...entries.map((entry) => bookItem(entry.work)));

    // if the page shows a count for this shelf, bring it up to date
    const count = document.querySelector('[data-count="' + shelf.dataset.shelf + '"]');
    if (count) count.textContent = entries.length;

    // a shelf with no fallback books starts hidden. it has books now, so show it
    const section = shelf.closest("section");
    if (section) section.hidden = false;
  } catch (err) {
    // offline or blocked. the html fallback is already on the page
  }
}

document.querySelectorAll("[data-shelf]").forEach(fillShelf);
