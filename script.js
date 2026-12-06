// Function to highlight the searched word
function search_content() {
    let input = document.getElementById('searchInput').value.toLowerCase();
    let contents = document.getElementsByClassName('main-content');

    for (let i = 0; i < contents.length; i++) {
        let contentText = contents[i].innerHTML.toLowerCase();
        let index = contentText.indexOf(input);
        
        if (index !== -1) {
            let startPosition = contents[i].innerHTML.toLowerCase().indexOf(input);
            let endPosition = startPosition + input.length;
            let highlightedContent = contents[i].innerHTML.substring(0, startPosition) +
                                     '<span class="highlight">' + 
                                     contents[i].innerHTML.substring(startPosition, endPosition) + 
                                     '</span>' +
                                     contents[i].innerHTML.substring(endPosition);
            contents[i].innerHTML = highlightedContent;
            
            // Scroll to the position of the highlighted word
            let highlightedWord = contents[i].querySelector('.highlight');
            highlightedWord.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            break; // Stop searching after finding the first occurrence
        }
    }
}

// Function to remove the highlight
function remove_highlight() {
    let highlights = document.querySelectorAll('.highlight');
    highlights.forEach(function(element) {
        element.outerHTML = element.innerHTML;
    });
}

// Add event listener to the close button (x)
document.getElementById('searchInput').addEventListener('input', function(event) {
    if (event.target.value === '') {
        remove_highlight();
    }
});
