(function() {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw1_pojedynczy = document.getElementById('cw1_pojedynczy')
  const cw1_dodaj = document.getElementById('cw1_dodaj')
  const cw2 = document.getElementById('cw2')
  const cw2_pojedynczy = document.getElementById('cw2_pojedynczy')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  cw1.addEventListener("click", function() {
    answer.innerHTML = '<p><em>Loading...</em></p>';
    const startTime = Date.now();

    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(posts => {
        const elapsed = Date.now() - startTime;
        const delay = Math.max(0, 500 - elapsed);
        setTimeout(() => {
          let html = '<h1>Lista wszystkich postów</h1>';
          html += '<ul style="list-style:none; padding:0;">';

          posts.forEach(post => {
            html += `
              <li style="margin-bottom:10px; padding-bottom:10px;">
                <strong style="color:red;">${post.id}. ${post.title}</strong><br>
                <em>userId: ${post.userId}</em><br>
                <p style="color:green;">${post.body}</p>
              </li>
            `;
          });
          html += '</ul>';
          answer.innerHTML = html;
        }, delay);
      })

      .catch(error => {
        console.error(error);
        answer.innerHTML = '<p>Błąd podczas pobierania danych</p>';
      });
  });

  cw1_pojedynczy.addEventListener("click", function() {
    answer.innerHTML = '<p><em>Loading...</em></p>';
    const postId = document.getElementById('post_id').value;
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then(response => response.json())
      .then(post => {
        let html = `
          <h2>Post ID: ${post.id}</h2>
            <strong style="color:red;">${post.title}</strong><br>
            <em>userId: ${post.userId}</em><br>
            <p style="color:green;">${post.body}</p>
        `;
        answer.innerHTML = html;
      })
      .catch(error => {
        console.error(error);
        answer.innerHTML = '<p>Błąd podczas pobierania danych</p>';
      });
  })

  cw1_dodaj.addEventListener("click", async function() {
    answer.innerHTML = '<p><em>Processing...</em></p>';
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title: document.getElementById('title').value,
          body: document.getElementById('body').value,
          userId: 1
        }),
      });
      const data = await res.json();
      console.log(data);
      answer.innerHTML = `<p>Dodano nowy post o ID = ${data.id}</p>`;
    } catch (error) {
      console.error(error);
      answer.innerHTML = '<p>Błąd podczas dodawania posta.</p>';
    }
  });


  cw2.addEventListener("click", function() {
    answer.innerHTML = '<p><em>Loading...</em></p>';

    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(posts => {
        let html = '<h1 style="text-align: center;">Lista wszystkich postów</h1>';
        html += '<table style="width:100%; border-collapse: collapse;">';
        html += '<thead><tr><th style="text-align: center; padding: 8px; border: 1px solid #ddd;">ID</th><th style="text-align: center; padding: 8px; border: 1px solid #ddd;">Tytuł</th><th style="text-align: center; padding: 8px; border: 1px solid #ddd;">Body</th></tr></thead>';
        html += '<tbody>';

        posts.forEach(post => {
          html += '<tr>';
          html += `<td style="text-align: center; padding: 8px; border: 1px solid #ddd;">${post.id}</td>`;
          html += `<td style="text-align: center; padding: 8px; border: 1px solid #ddd; color: red;">${post.title}</td>`;
          html += `<td style="text-align: center; padding: 8px; border: 1px solid #ddd; color: green;">${post.body}</td>`;
          html += '</tr>';
        });

        html += '</tbody></table>';
        answer.innerHTML = html;
      })
      .catch(error => {
        console.error(error);
        answer.innerHTML = '<p>Błąd podczas pobierania danych</p>';
      });
  })

  cw2_pojedynczy.addEventListener("click", function() {
    const postId = document.getElementById('post_id2').value;
    fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
      .then(response => response.json())
      .then(post => {
        console.log(post);
      })
      .catch(error => {
        console.error(error);
      });
  })

  cw3.addEventListener("click", function() {
    //TODO
  })

})();
