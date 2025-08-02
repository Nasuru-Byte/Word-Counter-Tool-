document.getElementById('calculate-btn').addEventListener('click', function() {
    let txt = document.getElementById('input-text').value.trim();
    let wordCount = txt === "" ? 0 : txt.split(/\s+/).length;
    
    let result = document.getElementById("result");
    result.innerHTML = `Words: ${wordCount} `;
});