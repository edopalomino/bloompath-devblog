(function(){
  const md = window.markdownit({html:true});
  const postsListEl = document.getElementById('posts-list');
  const postView = document.getElementById('post-view');
  const listView = document.getElementById('list-view');
  const postContent = document.getElementById('post-content');
  const backBtn = document.getElementById('back-btn');
  const yearEl = document.getElementById('year');
  yearEl.textContent = new Date().getFullYear();

  async function loadIndex(){
    try{
      const res = await fetch('posts/posts.json');
      const posts = await res.json();
      renderList(posts);
    }catch(e){
      postsListEl.innerText = 'Error cargando posts.';
      console.error(e);
    }
  }

  function renderList(posts){
    postsListEl.innerHTML = '';
    if(!posts.length){ postsListEl.innerHTML = '<p>No hay entradas todavía.</p>'; return }
    posts.forEach(p => {
      const c = document.createElement('div'); c.className='card';
      c.innerHTML = `
        <div class="card-header"><span>${p.title}</span></div>
        <div class="card-body">
          <div class="meta">◆ ${p.date}</div>
          <h3>${p.title}</h3>
          <p>${p.excerpt || ''}</p>
          <button class="btn" data-slug="${p.slug}">▶ Leer</button>
        </div>`;
      postsListEl.appendChild(c);
    });
    postsListEl.addEventListener('click', async (ev) =>{
      const btn = ev.target.closest('button[data-slug]');
      if(!btn) return;
      const slug = btn.dataset.slug; await openPost(slug);
    });
  }

  async function openPost(slug){
    try{
      const res = await fetch(`posts/${slug}.md`);
      if(!res.ok) throw new Error('No se encontró el post');
      const txt = await res.text();
      const html = md.render(txt);
      postContent.innerHTML = html;
      listView.classList.add('hidden');
      postView.classList.remove('hidden');
      history.pushState({slug}, '', `#${slug}`);
    }catch(e){
      postContent.innerHTML = '<p>Error cargando el post.</p>';
      console.error(e);
    }
  }

  backBtn.addEventListener('click', () => {
    history.pushState({}, '', location.pathname);
    postView.classList.add('hidden');
    listView.classList.remove('hidden');
  });

  window.addEventListener('popstate', (ev) => {
    if(location.hash){ const slug = location.hash.slice(1); openPost(slug); }
    else{ postView.classList.add('hidden'); listView.classList.remove('hidden'); }
  });

  // on load: if there's a hash, open that post
  loadIndex().then(()=>{
    if(location.hash){ const slug = location.hash.slice(1); if(slug) openPost(slug); }
  });
})();