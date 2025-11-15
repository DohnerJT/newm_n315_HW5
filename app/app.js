import {PageChange, ScreenCheck, ScreenSwap} from "../model/model.js"
import{SignIn, SignUp} from "../lib/user.js"

let screenState = {desktop: false, tablet: false, phone: true}

let userState = false

function initListeners() {
    // console.log("Listaners Initiated")
    
    $(window).on("resize", function(){
        screenState = ScreenCheck(screenState)
    })

    $(window).on("hashchange", function () {
        
        let hashEvent = GetHash()

        if(hashEvent === "login" && userState){
            userState = false
            alert("You've Loged Out\n\nGood By")
            window.location.hash = "#home"
        }else{
            PageChange(hashEvent)
        }

    });

    $("nav").on("click", "#mobile_menu_bars" ,function () {
        
        $("#mobile_menu").toggle();
    })

    $("nav").on("mouseenter", "#mobile_menu a" ,function () {
        
        // console.log(e.currentTarget)
        $(this).css("height", "40px")
        $(this).css("box-shadow", "inset -5px -10px 10px #587C83")
        
    })

    $("nav").on("mouseleave", "#mobile_menu a" ,function () {
        
        // console.log(e.currentTarget)
        $(this).css("height", "30px")
        $(this).css("box-shadow", "none")

    })

    $("#contentBody").on("click","button" ,function (event) {
        console.log(event)

        let buttonClicked = $(event.target).attr("value");
        let buttonSub = $(event.target).attr("name");
        ButtonNavigation(buttonClicked, buttonSub)
    });
}


function GetHash(){

    let hash = location.hash

        if(hash == ""){
            hash = "home"
        }else{
            hash = hash.replace("#", "")
        }

        return hash
}

function ButtonNavigation(value, subValue) {
    
    switch (value) {
        case "sign_up":
            userState = SignUp()
            if(userState){
                alert("Welcom!!\n\nYou've Signed up and Loged In")
                window.location.hash = "#home"
            }
            break;
        case "sign_in":
            userState = SignIn()
            if(userState){
                alert("Welcom!!\n\nYou've Loged In")
                window.location.hash = "#home"
            }
            break;
        case "blog_article":
            // PageChange(`blog_article/${subValue}`)
            if(userState){
                window.location.hash = `#blog_article/${subValue}`
                break
            }
            window.location.hash = "#login"
            break;
        default:
            break;
    }

    console.log("user State: " + userState)
}

$(document).ready(function () {
   
    ScreenCheck(screenState) 

    PageChange(GetHash())
    // PageChange("cart")

    initListeners();
})