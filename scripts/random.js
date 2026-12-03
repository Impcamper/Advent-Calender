//The idea is that it will grab 24 items and then feed them into the cubes which are attached
//To the calendar element
const url="json/data.json";
async function getTfs(){
    const response = await fetch(url);
    const data = await response.json();
    randomizer(data.tfs);
    
}
function randomizer(data) {
    //This should grab a random assortement of 24 entries.
    //Should be done via generating 24 numbers that protrain to the max size of
    //the data, then fetch the data into a new array
    // aka random number array with no dupes, then use that array to fetch from main array
    //for result array
    const randarray =[];
    if (!localStorage.getItem("array")){
    for(x=0;x<24;x++){
        number=Math.floor(Math.random()*data.length)
        if(!randarray.includes(data[number])){
            randarray.push(data[number])
        }
        else{x--;}
    }
    localStorage.setItem("array",JSON.stringify(randarray));
    }
    else{
        const stored = JSON.parse(localStorage.getItem("array"))
        stored.forEach(item=>{randarray.append(item)})
    }
    const holder = document.getElementById("calendar");
    randarray.forEach(item => {
        let box = document.createElement("div");
        let thing = document.createElement("div")
        let tf = document.createElement("h2");
        //let person = document.createElement("p");
        let link = document.createElement("a");
        let button = document.createElement("button");

        thing.classList.add("hidden");
        button.classList.add("hider");
        thing.id =(item.tf+"r");
        button.id =(item.tf);
        button.setAttribute("onclick","unhide(this.id)")


        tf.textContent=item.tf;
        link.textContent=item.submiter;
        button.textContent=randarray.indexOf(item)+1;
        link.href=item.link;

        box.append(button)
        thing.append(tf);
        //box.append(person);
        thing.append(link);
        box.append(thing)

        console.log(item)

        holder.append(box);
    })


}


getTfs();