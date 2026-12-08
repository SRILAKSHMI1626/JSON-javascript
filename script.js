
fetch("https://jsonplaceholder.typicode.com/photos")
    .then((response) => response.json())
    .then((data) => {

        for (let i = 0; i < 10; i++) {

            let item = data[i];

            console.log(item.id, "|", item.title);

        }

    })
    .catch((error) => console.error("Error:", error));
