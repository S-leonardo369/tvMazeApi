const form = document.querySelector('form');
const showInput = document.getElementById('showInput');

form.addEventListener("submit", function(e){
    e.preventDefault();
    let inputValue = form.elements.query.value;
    search(inputValue);
    form.elements.query.value = "";
})

const search = async (query) => {
    try {
        const config = {params: {
            q : query
        }}
        const res = await axios.get(`https://api.tvmaze.com/search/shows`, config);
        image(res.data, query);
    }catch(e){
        console.log("no show found?!!");
    }
}

const image = (shows, query) => {
    const h2 = document.createElement('h2');
    h2.innerText = `Here are your results for "${query}":`;
    document.body.append(h2);
    for (let show of shows){
        if (!show.show.image) continue;
        const img = document.createElement('img');
        img.src = show.show.image.medium;
        document.body.append(img);
    }
}