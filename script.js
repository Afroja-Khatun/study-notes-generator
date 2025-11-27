function generateNotes() {
    let topic = document.getElementById("topic").value.trim();
    let result = document.getElementById("result");

    if (topic === "") {
        result.innerHTML = "<p>Please enter a topic.</p>";
        return;
    }

    // Fake AI notes logic
    let notes = `
        <h3>Notes on ${topic}</h3>
        <ul>
            <li>Definition: Short explanation about ${topic}.</li>
            <li>Key Points: Important points related to ${topic}.</li>
            <li>Uses: Where ${topic} is applied in real life.</li>
            <li>Example: A simple example of ${topic}.</li>
        </ul>
    `;

    result.innerHTML = notes;
}
