fetch("content/interview.json")
    .then(res => res.json())
    .then(data => {

        const container =
          document.getElementById("content");

        data.topics.forEach(item => {

            container.innerHTML += `
              <div class="card">

                <h2>${item.title}</h2>

                <h3>${item.question}</h3>

                <p>${item.answer}</p>

              </div>
            `;
        });
    });
