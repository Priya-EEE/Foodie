
const params = new URLSearchParams(window.location.search);





async function category() {

    try {

        const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php')
        const data = await res.json()

        console.log(data);

        const categorylist = data.categories

        document.getElementById('cat').innerHTML=categorylist.slice(0,6).map((items)=>
        `
        <a href='./categories.html?name=${encodeURIComponent(items.strCategory)}' id="cat" class="bg-[#6CC63F1A]  w-fit flex flex-col transform transition duration-300 hover:scale-120 gap-5 px-5 pb-5 rounded-4xl my-15">
            <img class="mt-[-50px] transform transition duration-500 hover:scale-150"  src='${items.strCategoryThumb}' alt="">
            
            <h3 class="text-center font-semibold ">${items.strCategory}</h3>


        </a>
            
`).join('')

        

        
    } catch (error) {
        console.log(error);
        
        
    }
    
}

async function fetchmeal() {

    try {

        const res1 = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken')

        const data1 = await res1.json()

        console.log("data",data1);

        const datalist1 = data1.meals

        document.getElementById('meal1').innerHTML = datalist1.slice(0,10).map((item)=>

        `<a href='./reciepydetails.html?id=${item.idMeal
        }'> <div class="cursor-pointer transition duration-300 hover:scale-105 ">


              

                <img   class="rounded-2xl transition duration-700 hover:scale-115 " src='${item.strMealThumb}' alt="">
                <h3 class="font-semibold py-2" >${item.strMeal} </h3>

        

              

                <div class="flex flex-row justify-between flex-wrap gap-2 ">

                    <div class=" w-fit rounded-2xl   py-1 bg-gray-200  ">    
                        <img  src="images/Timer.png" class="inline block " alt=""><label class=" text-gray-700" for="">30 minutes</label>
                    </div>
                
                
                    <div class=" w-fit rounded-2xl  py-1 bg-gray-200 ">    
                        <img src="images/ForkKnife.png" class="inline block " alt=""><label class="text-gray-700 px-2" for="">Chicken</label>
                    </div>
                
                </div>
                

                
                
            </div></a>
        `).join('')
        
        
    } catch (error) {

        console.log("error",error);
        
        
    }
    
}


async function instagram() {

    try {

        const res = await fetch('https://www.themealdb.com/api/json/v1/1/filter.php?i=chicken')

        const data = await res.json()

        const datalist = data.meals

        document.getElementById('insta').innerHTML = datalist.slice(6,10).map((items)=>
        `
<div class="w-70 my-20">

            <div class="flex flex-row justify-between items-center">

            <div class="flex flex-row items-center ">


            <div class="rounded-full w-20 h-20 bg-black scale-50 cursor-pointer transition duration-500 hover:scale-55 ">
            
                <h1 class="font-[Lobster] text-white px-[10px] py-8 text-[13px]" >Foodieland<span class="
                    p-[1.5px] rounded-full bg-orange-500 inline-block -ml-[0.2px] "></span> </h1>                

            </div>

            <div >
                <h4 class="font-semibold cursor-pointer hover:underline ">Foodieland. <span class="  text-[10px] rounded-full bg-blue-500 px-[5px] py-[3px] text-white font-bold"><i class="fa-solid fa-check"></i></span></h4>

                <h4>Tokyo, Japan</h4>
                
                
            </div>

        </div>

        <div class="text-2xl hover:text-blue-400 cursor-pointer  ">
            <i class="fa-solid fa-ellipsis "></i>
        </div>

    </div>


    <img src='${items.strMealThumb}' alt="">



    <div class="flex flex-row justify-between py-2 px-1 text-xl">

    <div class="flex flex-row gap-2">
        <i class="fa-solid fa-heart text-blue-300 cursor-pointer focus:fa-solid fa-heart hover:text-blue-400 focus:text-red-500 " tabindex="0"></i>
        <i class="fa-regular fa-comment cursor-pointer hover:text-blue-400 focus:text-red-500" tabindex="0"></i>
        <i class="fa-solid fa-share cursor-pointer hover:text-blue-400 focus:text-red-500" tabindex="0"></i>
    </div>

    <i class="fa-solid fa-bookmark cursor-pointer hover:text-blue-400 focus:text-red-500" tabindex="0"></i>

</div>


    <div  >
        <img  class="inline-block scale-70 hover:scale-80 cursor-pointer " src="images/Ellipse 2.png" alt="">

        <p class="inline-block">Liked by <span class="font-semibold">craig_love</span> and <span class="font-semibold">44,686</span></p>
 
        <h1 class="px-2"><span class="font-semibold">Foodieland.</span> The vegetables dishes need to have certain  vitamin for those people</h1>

        <p class="px-2 py-2 text-sm font-semibold opacity-60">September 19</p>

    </div>
    



</div>


        `).join('')


        
    } catch (error) {
        console.log("error",error);
        
        
    }
    
}


async function fetchdishcat(){

    try {
        
        const categoryName = params.get('name');    

        console.log(categoryName);

        document.getElementById('category1').innerHTML=
       
        `${categoryName}`

        


        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${categoryName}`)

        console.log("res",res);
        

        const data = await res.json()
        console.log("datacat",data);
        

        const datalist = data.meals

        console.log("datadish",datalist);
        

        document.getElementById('dishcat').innerHTML = datalist.map((items)=>
        `              
<div class=" w-fit my-10 px-4 rounded-4xl" >

    <img  class="rounded-2xl my-10  cursor-pointer transition duration-500 hover:scale-120" src='${items.strMealThumb}' alt="">
    <h3  class="text-xl font-semibold cursor-pointer hover:underline" >${items.strMeal} </h3>



  

    <div class="flex flex-row gap-10">

        <div class=" w-fit rounded-2xl  py-1 bg-gray-200  ">    
            <img src="images/Timer.png" class="inline block " alt=""><label class=" text-gray-700" for="">30 minutes</label>
        </div>
    
    
        <div class=" w-fit rounded-2xl  py-1 bg-gray-200 ">    
            <img src="images/ForkKnife.png" class="inline block " alt=""><label class="text-gray-700 px-2" for="">${categoryName}</label>
        </div>
    
    </div>
    

    
    
</div>
`).join('')

        

       
      
         

        
    } catch (error) {
        
        console.log(error);
        
    }
}

function handlemenu(){
    document.getElementById('mobnav').classList.remove('hidden')
    document.getElementById('btn-open').classList.add('hidden')
}



async function fetchyt(){


    try {

        const idname = params.get('id')

        const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${idname}`)

        const data = await res.json()

        const datalist = data.meals[0]

        console.log("yt",datalist);

        const youtubeUrl = datalist.strYoutube; // e.g., "https://www.youtube.com/watch?v=bCr3GasJWwE";
        console.log("ytUrl",youtubeUrl);
        
        const videoId = youtubeUrl.split("v=")[1]; // extract the ID
        console.log(videoId);
        
        
        const embedUrl = `https://www.youtube.com/embed/${videoId}`;
        

        document.getElementById('ythead').innerHTML = 

        `
        <h1 class="font-[Lobster] text-4xl font-bold">${datalist.strMeal}
        }</h1>
        `
          

        document.getElementById('ytiframe').innerHTML = 
        `
        <iframe width="800" height="550" src='${embedUrl}' title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
        `


        
        
        
    } catch (error) {
        
        console.log(error);
        
        
    }
}




category()

fetchmeal()

instagram()

fetchdishcat() 

fetchyt() 