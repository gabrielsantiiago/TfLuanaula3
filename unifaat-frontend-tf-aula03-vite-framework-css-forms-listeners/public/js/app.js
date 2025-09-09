document.addEventListener("DOMContentLoaded", (event) => {
    const form = document.getElementById('cadastro');
    const nome = document.getElementById('nome');
    const categoria = document.getElementById('categoria');
    const aceito = document.getElementById('aceito');
    const arquivo = document.getElementById('arquivo');
    
    const pNome = document.getElementById('p-nome');
    const pCategoria = document.getElementById('p-categoria');
    const pAceito = document.getElementById('p-aceito');
    const pArquivo = document.getElementById('p-arquivo');
    
    nome.addEventListener('input', () => {
        pNome.textContent = nome.value || '—';
    });
    
    categoria.addEventListener('change', () => {
        pCategoria.textContent = categoria.value || '—';
    });
    
    aceito.addEventListener('change', () => {
        pAceito.textContent = aceito.checked ? 'sim' : 'não';
    });
    
    arquivo.addEventListener('change', () => {
        pArquivo.textContent = arquivo.files[0]?.name || 'nenhum';
    });
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        console.log(Object.entries(formData));
    });
});