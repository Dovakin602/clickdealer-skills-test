


function toggleMiddleItem(){
        const middlediv = document.getElementById("middlediv");
        const hidingbutton = document.getElementById("hidingbutton");

        middlediv.hidden = !middlediv.hidden;
        var text = "hide middle item";
        if(middlediv.hidden){
            text = "show middle item";
            hidingbutton.ariaExpanded="false";
        }
        else{
            hidingbutton.ariaExpanded="true";
        }

        hidingbutton.textContent = text;

}



function logMiddleDiv(){
    const middlediv = document.getElementById("middlediv");
    console.log(middlediv);
}


logMiddleDiv();