//The idea is that it will grab 24 items and then feed them into the cubes which are attached
//To the calendar element
const url="json/data.json";
async function getTfs(){
    const response = await fetch(url);
    const data = await response.json();
    randomizer(data);
    
}
async function randomizer(data) {
    //This should grab a random assortement of 24 entries.
    //Should be done via generating 24 numbers that protrain to the max size of
    //the data, then fetch the data into a new array
    // aka random number array with no dupes, then use that array to fetch from main array
    //for result array
    const numarray = [];
    const randarray =[];
    const x = 24;
    const result = 0;
    for (let x =24; x>0; x=x){
        result = randnum(data.length);
        if (numarray.includes(result)){
            continue
        }
        else{
            numarray.push(result)
            x--
        }
    }
    
    //then i have the array and use it to move the one list into a new one that is randomized
    numarray.forEach((num)=> {
        randarray.push(data.at(num))
    })
    display(randarray.tfs);
}

async function randnum(max){
    const minCeiled = Math.ceil(0);
    const maxFloored = Math.floor(max.length);
    return numbers = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled); 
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