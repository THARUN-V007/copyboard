const textArea = document.getElementById('text-input');
const copyBtn = document.getElementById('copy-btn');
const pasteBtn = document.getElementById('paste-btn');
const statusMsg = document.getElementById('status-msg');


copyBtn.addEventListener('click', async () => {
    const textToCopy = textArea.value;
    
    
    if (!textToCopy) {
        showStatus('Nothing to copy! ⚠️', true);
        return;
    }

    try {
       
        await navigator.clipboard.writeText(textToCopy);
        showStatus('Copied to Clipboard! ✅');
    } catch (err) {
        console.error('Failed to copy: ', err);
        showStatus('Failed to copy ❌', true);
    }
});


pasteBtn.addEventListener('click', async () => {
    try {
        
        const text = await navigator.clipboard.readText();
        textArea.value = text;
        showStatus('Pasted from Clipboard! 📋');
    } catch (err) {
        console.error('Failed to paste: ', err);
        showStatus('Permission denied or empty! ❌', true);
    }
});


function showStatus(message, isError = false) {
    statusMsg.innerText = message;
    statusMsg.classList.add('visible');
    
    if (isError) {
        statusMsg.classList.add('error');
    } else {
        statusMsg.classList.remove('error');
    }

    
    if (window.statusTimeout) clearTimeout(window.statusTimeout);

    
    window.statusTimeout = setTimeout(() => {
        statusMsg.classList.remove('visible');
    }, 2000);
}