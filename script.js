// Elementos do DOM
const notepad = document.getElementById('notepad');
const clearBtn = document.getElementById('clearBtn');
const statusSpan = document.getElementById('status');

// Chave do localStorage
const STORAGE_KEY = 'bloco-de-notas';

// Carregar notas ao abrir a página
function loadNotes() {
    const savedNotes = localStorage.getItem(STORAGE_KEY);
    if (savedNotes) {
        notepad.value = savedNotes;
        updateStatus('Notas carregadas', 'saved');
    }
}

// Atualizar status
function updateStatus(message, type = 'default') {
    statusSpan.textContent = message;
    statusSpan.className = 'status ' + type;
}

// Salvar notas no localStorage
function saveNotes() {
    try {
        localStorage.setItem(STORAGE_KEY, notepad.value);
        updateStatus('Salvo com sucesso', 'saved');
    } catch (error) {
        console.error('Erro ao salvar notas:', error);
        updateStatus('Erro ao salvar', 'default');
    }
}

// Salvar ao fechar a aba/janela
window.addEventListener('beforeunload', function() {
    saveNotes();
});

// Salvar ao pressionar Ctrl+S
document.addEventListener('keydown', function(event) {
    if ((event.ctrlKey || event.metaKey) && event.key === 's') {
        event.preventDefault();
        saveNotes();
    }
});

// Salvar periodicamente (a cada 10 segundos) enquanto o usuário está digitando
let saveTimeout;
notepad.addEventListener('input', function() {
    clearTimeout(saveTimeout);
    updateStatus('Salvando...', 'saving');
    
    saveTimeout = setTimeout(function() {
        saveNotes();
    }, 1000);
});

// Limpar todas as notas
clearBtn.addEventListener('click', function() {
    if (confirm('Tem certeza que deseja limpar todas as notas? Esta ação não pode ser desfeita.')) {
        notepad.value = '';
        localStorage.removeItem(STORAGE_KEY);
        updateStatus('Notas limpas', 'saved');
        notepad.focus();
    }
});

// Ao sair (visibilitychange)
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        saveNotes();
    }
});

// Carregar notas quando a página carrega
window.addEventListener('load', loadNotes);

// Salvar também ao sair da página (pagehide)
window.addEventListener('pagehide', function() {
    saveNotes();
});
