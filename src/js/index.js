


function toggleMiddleItem(){
        const middlediv = document.getElementById("middlediv");
        const hidingbutton = document.getElementById("hidingbutton");

        middlediv.hidden = !middlediv.hidden;
        var text = "hide middle item";
        if(middlediv.hidden){
            text = "show middle item";
            middlediv.ariaExpanded="false";
        }
        else{
            middlediv.ariaExpanded="true";
        }

        hidingbutton.textContent = text;

}