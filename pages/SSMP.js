document.addEventListener('DOMContentLoaded', () => {
    // Back-button toggles navigation visibility (collapse/expand)
    // Note: This is also handled by common.js, so we check if it's already initialized
    const backBtn = document.querySelector('.back-button');
    if (backBtn && !backBtn.hasAttribute('data-initialized')) {
        backBtn.style.cursor = 'pointer';
        backBtn.setAttribute('data-initialized', 'true');
        backBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            document.body.classList.toggle('nav-collapsed');
        });
    }

    const input = document.getElementById('ssmpSearch');
    if (!input) return;

    const navButtons = Array.from(document.querySelectorAll('.Navigation-section button'));
    const tables = Array.from(document.querySelectorAll('.Class-Update-Table'));
    const boxItems = Array.from(document.querySelectorAll('.box-styling'));
    const clearBtn = document.getElementById('ssmpClear');

    let marks = [];
    let currentIndex = -1;

    function normalize(s) { return (s || '').toString().toLowerCase(); }

    function searchAll(q) {
        const term = normalize(q).trim();
        if (!term) {
            // show everything
            navButtons.forEach(b => b.style.display = 'flex');
            tables.forEach(t => {
                Array.from(t.rows).forEach((r, i) => r.style.display = i === 0 ? 'table-row' : 'table-row');
            });
            boxItems.forEach(b => b.style.display = 'block');
            clearHighlights();
            marks = [];
            currentIndex = -1;
            updateClearVisibility('');
            return;
        }

        // nav buttons: show if button text contains term
        navButtons.forEach(b => {
            const txt = normalize(b.textContent);
            b.style.display = txt.includes(term) ? 'flex' : 'none';
        });

        // tables: filter rows (keep header)
        tables.forEach(t => {
            Array.from(t.rows).forEach((row, idx) => {
                if (idx === 0) { row.style.display = 'table-row'; return; }
                const rowText = normalize(row.textContent);
                row.style.display = rowText.includes(term) ? 'table-row' : 'none';
            });
        });

        // boxes: show if contents match
        boxItems.forEach(b => {
            const txt = normalize(b.textContent);
            b.style.display = txt.includes(term) ? 'block' : 'none';
        });

        // highlight matches inside page
        clearHighlights();
        marks = highlightMatches(term) || [];
        currentIndex = marks.length ? 0 : -1;
        updateCurrentMark();
        updateClearVisibility(term);
    }

    function clearHighlights() {
        document.querySelectorAll('mark.ssmp-highlight').forEach(m => {
            const parent = m.parentNode;
            parent.replaceChild(document.createTextNode(m.textContent), m);
            parent.normalize && parent.normalize();
        });
    }

    function highlightMatches(term) {
        if (!term) return;
        const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        const re = new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
        const nodes = [];
        while (walk.nextNode()) nodes.push(walk.currentNode);
        let created = [];
        nodes.forEach(textNode => {
            if (!textNode.parentNode) return;
            if (textNode.nodeValue && re.test(textNode.nodeValue)) {
                const span = document.createElement('span');
                const frag = document.createDocumentFragment();
                let lastIndex = 0;
                textNode.nodeValue.replace(re, (match, offset) => {
                    if (offset > lastIndex) frag.appendChild(document.createTextNode(textNode.nodeValue.slice(lastIndex, offset)));
                    const mark = document.createElement('mark');
                    mark.className = 'ssmp-highlight';
                    mark.textContent = match;
                    mark.tabIndex = -1;
                    frag.appendChild(mark);
                    lastIndex = offset + match.length;
                });
                if (lastIndex < textNode.nodeValue.length) frag.appendChild(document.createTextNode(textNode.nodeValue.slice(lastIndex)));
                textNode.parentNode.replaceChild(frag, textNode);
                // collect marks from the replacement
                Array.from(textNode.parentNode.querySelectorAll('mark.ssmp-highlight')).forEach(m => created.push(m));
            }
        });
        // Remove duplicates (same mark discovered multiple times)
        created = Array.from(new Set(created));
        return created;
    }

    function updateCurrentMark() {
        // remove current
        document.querySelectorAll('mark.ssmp-highlight.current').forEach(m => m.classList.remove('current'));
        if (currentIndex >= 0 && marks[currentIndex]) {
            const el = marks[currentIndex];
            el.classList.add('current');
            el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            // focus for keyboard users
            try { el.tabIndex = -1; el.focus({ preventScroll: true }); } catch (e) { }
        }
    }

    function updateClearVisibility(val) {
        if (!clearBtn) return;
        if (val && val.length) clearBtn.classList.remove('hidden'); else clearBtn.classList.add('hidden');
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            input.value = '';
            searchAll('');
            input.focus();
        });
        // hide initially
        updateClearVisibility(input.value);
    }

    // keyboard navigation for matches
    input.addEventListener('keydown', (ev) => {
        if (!marks || !marks.length) return;
        if (ev.key === 'ArrowDown' || ev.key === 'Enter') {
            ev.preventDefault();
            currentIndex = (currentIndex + 1) % marks.length;
            updateCurrentMark();
        } else if (ev.key === 'ArrowUp') {
            ev.preventDefault();
            currentIndex = (currentIndex - 1 + marks.length) % marks.length;
            updateCurrentMark();
        } else if (ev.key === 'Escape') {
            input.value = '';
            searchAll('');
        }
    });

    let timeout = null;
    input.addEventListener('input', (e) => {
        const q = e.target.value;
        clearTimeout(timeout);
        timeout = setTimeout(() => searchAll(q), 180);
    });

    // Open modal when Actions button is clicked
document.querySelectorAll(".actions-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("actionModal").style.display = "flex";
  });
});

// Close modal
document.getElementById("closeModal").addEventListener("click", () => {
  document.getElementById("actionModal").style.display = "none";
});

// Edit student
document.getElementById("editBtn").addEventListener("click", () => {
  window.location.href = "Edit-student.html"; // Your edit page
});

// Delete student
document.getElementById("deleteBtn").addEventListener("click", () => {
  alert("Student deleted successfully.");
});

});
