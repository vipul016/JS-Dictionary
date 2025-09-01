const input = document.getElementById('text-input');
const btn = document.getElementById('btn');
const output = document.getElementById('output');

btn.addEventListener('click',()=>{
    getMeaning(input.value).then((val)=>{
        // output.textContent = val[0].meanings[2];
        output.textContent = val[0].meanings[0].definitions[0].definition;
    });
});
input.addEventListener('keydown',(e)=>{
    if(e.key=="Enter"){
         getMeaning(input.value).then((val)=>{
        // output.textContent = val[0].meanings[2];
        output.textContent = val[0].meanings[0].definitions[0].definition;
        });
    }
})
async function getMeaning(word){
    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
    
    try{
        const response = await fetch(url);
        if(!response.ok){
        throw new Error(`Status: ${response.status}`)
        }
        const result = await response.json();
        // console.log(result);
        return result;
    }catch(error){
        console.error(error.message);
    }
}
