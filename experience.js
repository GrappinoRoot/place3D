const id = new URLSearchParams(location.search).get('id');

if (!id || !/^[a-z0-9-]+$/.test(id)) {
    document.getElementById('info').innerHTML = '<p>Esperienza non trovata.</p>';
} else {
    fetch('./registry.json')
        .then(r => r.json())
        .then(items => {
            const item = items.find(i => i.id === id);
            if (!item) {
                document.getElementById('info').innerHTML = '<p>Esperienza non trovata.</p>';
                return;
            }
            document.title = item.title + ' — Place3D';
            document.getElementById('frame').src = 'experiences/' + id + '/index.html';
            document.getElementById('title').textContent = item.title;
            document.getElementById('description').textContent = item.description;
            document.getElementById('author').textContent = 'di ' + item.author;
            document.getElementById('tag').textContent = item.tag;
            document.getElementById('fullscreen').href = 'experiences/' + id + '/index.html';

            document.getElementById('fullscreen').addEventListener('click', (e) => {
                e.preventDefault();
                const frame = document.getElementById('frame');
                if (frame.requestFullscreen) {
                    frame.requestFullscreen();
                } else if (frame.webkitRequestFullscreen) {
                    frame.webkitRequestFullscreen();
                }
            });
        });
}