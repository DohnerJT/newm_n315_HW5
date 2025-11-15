

export function PageChange(hash){
            $("#contentBody").empty();
            InsertPage("#contentBody" ,hash)


}

export function ScreenCheck(state){
    let width = $(window).width()

    if (width > 1465 && state.desktop == false) {
        state.desktop   = true
        state.tablet    = false
        state.phone     = false

        ScreenSwap("desktop")
        
        if($("#desktop_menu").length == 0){
            InsertPage("nav", "menu_desktop")
            
            $("#mobile_menu").remove()
            $("#mobile_menu_bars").remove()
        }

        console.log("Desktop State")

    }else if (width > 500 && width <= 1465 && state.tablet == false){
        
        $("#desktop_menu").remove()
        state.desktop   = false
        state.tablet    = true
        state.phone     = false
        
        ScreenSwap("tablet")

        if($("#mobile_menu").length == 0){
            InsertPage("nav", "menu_mobile")
            $("#desktop_menu").remove()
        }
        console.log("Tablet State")

    }else if (width <= 500 && state.phone == false){
        state.desktop   = false
        state.tablet    = false
        state.phone     = true
        
        $("#desktop_menu").remove()

        ScreenSwap("phone")

        if($("#mobile_menu").length == 0){
            InsertPage("nav", "menu_mobile")
            $("#desktop_menu").remove()
        }
        // MakeMenuIcon()
        console.log("phone State")
    }

    
    return state
}

export function ScreenSwap(type){

    console.log($("nav").attr("class"))
    $("nav").removeClass($("nav").attr("class"))
    $("nav").addClass("nav_"+type)


}

function InsertPage(target, type) {
    
    console.log(`pages/${type}.html`)
    $.get(`pages/${type}.html`, function (data) {
        
        $(target).append(data)
    }).fail(function(e){
        console.log(e)
    })
}

