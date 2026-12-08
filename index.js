fetch("https://dummyjson.com/quotes")
    .then((response) => response.json())
    .then((data) => {
        for (let i = 0; i < data.quotes.length; i++) {
            let item=data.quotes[7];
            console.log(item.id,"|",item.quote
            ); 
        }
    })
    .catch((error) => console.error("Error:", error));