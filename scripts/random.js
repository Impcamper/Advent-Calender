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
    for(x=0;x<5;x++){
        number=Math.floor(Math.random()*data.length)
        if(!randarray.includes(data[number])){
            randarray.push(data[number])
        }
        else{x--;}
    }

    display(randarray.tfs);
}


//finally construction
const display = (list) => {
    const holder = document.getElementById("calendar");

    list.foreach((list)=> {
        let box = document.createElement("div");
        let tf = document.createElement("h2");
        let person = document.createElement("p");
        let link = document.createElement("a");

        tf.textContent=list.tf;
        person.textContent=list.submiter;
        link.href=list.link;
//might need to add something to click on?
        box.append(tf);
        box.append(person);
        box.append(link);
        holder.append(box);
    })
}

getTfs();