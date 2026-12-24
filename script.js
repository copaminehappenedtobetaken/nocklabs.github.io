// js file of doom and despair

function main() {
    // all the pages lol
    const codeMap = {   
        manyw: "manyw-page",
        nlabs: "nlabs-page",
        prone: "prone-page",
        nwdwn: "nwdwn-page",
        virus: "nwdwn-page",
        lilia: "lilia-page",
        mwp02: "lilia-page",
        white: "white-page",
        mwp04: "white-page",
        evrly: "evrly-page",
        mwp01: "evrly-page",
        beta4: "white-page",
        lstar: "lstar-page",
        mwp03: "lstar-page",
        chloe: "lstar-page",
        jhnsn: "lstar-page",
        simx2: "simx2-page",
        jonas: "simx2-page",
        marin: "marin-page",
        ctrlz: "marin-page",
        nikog: "nikog-page",
        blank: "blank-page",
        mwp00: "blank-page",
        mayag: "mayag-page",
        mn801: "mn801-page",
        nn104: "nn104-page",
        ff300: "ff300-page",
        fgf30: "fgf30-page",
        ang37: "ang37-page",
        nf801: "nf801-page",
        gn801: "gn801-page",
        fg8xx: "fg8xx-page",
        no317: "no317-page",
        nghre: "nghre-page",
        jg213: "jg213-page",
        web4c: "web4c-page",
        tvs52: "tvs52-page",
        gwb7a: "gwb7a-page",
        egb7e: "egb7e-page",
        nwb7a: "nwb7a-page",
        nab7e: "nab7e-page",
        gnb7b: "gnb7b-page",
        web7c: "web7c-page",
        gwb7x: "gwb7x-page",
        gfb7b: "gfb7b-page",
        a1101: "a1101-page",
        a1102: "a1102-page",
        a1031: "a1031-page",
        au408: "au408-page",
        a1104: "A1104-page",
        a1105: "A1105-page",
        a1108: "A1108-page",
        smkii: "SMKII-page",
        smk2p: "smk2p-page",
        x2sda: "x2sda-page",
        asher: "asher-page"
    }

    

    let isUser2 = false;
    // easy fading shit
    function fadeToPage(pageId) { 
        const mainMenu = document.getElementById('main-menu');
        const page = document.getElementById(pageId);

        mainMenu.classList.add('fade-out');

        setTimeout(() => {
            mainMenu.style.display = 'none';
            page.style.display = 'block';
            page.classList.add('fade-in');
            mainMenu.classList.remove('fade-out');
        }, 1000);
    }
    // this saves 200 lines, essentially this handles all back buttons
    function fadeBackToMenu(pageId) {   
        const page = document.getElementById(pageId);
        const mainMenu = document.getElementById("main-menu");

        page.classList.add("fade-out");

        setTimeout(() => {
            page.style.display = "none";
            mainMenu.style.display = "block";
            mainMenu.classList.add("fade-in");
            page.classList.remove("fade-out");
        }, 1000);
    }
    // we be delaying that shit
    function wait(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }


    // i think this submits everything...? future me: just the login is submitted by ths
    document.getElementById('login-form').addEventListener('submit', function(event) {
        event.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        
        // user and pass
        const correctUsername = 'xZyk03';
        const correctPassword = 'mom3nts_passiNG';
        const correctUsername2 = 'NOCKGUEST';
        const correctPassword2 = 'CarpeFuturum';
        const correctUsername3 = 'Portfolio';
        const correctPassword3 = 'Portfolio';
        // more constants i guess lol
        const errorMessage = document.getElementById('error-message');
        const loadingMessage = document.getElementById('loading-message');
        const loginContainer = document.getElementById('login-container');
        const mainMenu = document.getElementById('main-menu');
        // login functions
        if (username === correctUsername && password === correctPassword) { 
            errorMessage.style.display = 'none';
            loginContainer.classList.add('fade-out');

            setTimeout(function() {
                loginContainer.style.display = 'none';
                loginContainer.classList.remove('fade-out');
                loadingMessage.style.display = 'block';
                loadingMessage.classList.add('fade-in');

                setTimeout(function() {
                    loadingMessage.classList.remove('fade-in');
                    loadingMessage.classList.add('fade-out');

                    setTimeout(function() {
                        loadingMessage.style.display = 'none';
                        loadingMessage.classList.remove('fade-out');
                        mainMenu.style.display = 'block';
                        mainMenu.classList.add('fade-in');
                        document.getElementById('input1').focus();
                    }, 1000);
                }, 1500);
            }, 1000);
        } else if (username === correctUsername2 && password === correctPassword2) { 
            errorMessage.style.display = 'none';
            isUser2 = true
            loginContainer.classList.add('fade-out');
            document.getElementById("Welcome").textContent = "Welcome, GUEST.";

            setTimeout(function() {
                loginContainer.style.display = 'none';
                loginContainer.classList.remove('fade-out');
                loadingMessage.style.display = 'block';
                loadingMessage.classList.add('fade-in');

                setTimeout(function() {
                    loadingMessage.classList.remove('fade-in');
                    loadingMessage.classList.add('fade-out');

                    setTimeout(function() {
                        loadingMessage.style.display = 'none';
                        loadingMessage.classList.remove('fade-out');
                        mainMenu.style.display = 'block';
                        mainMenu.classList.add('fade-in');
                        document.getElementById('input1').focus();
                    }, 1000);
                }, 1500);
            }, 1000);
        } else if (username === correctUsername3 && password === correctPassword3) { 
            errorMessage.style.display = 'none';
            loginContainer.classList.add('fade-out');
            document.getElementById("Welcome").textContent = "Welcome, Business.";

            setTimeout(function() {
                loginContainer.style.display = 'none';
                loginContainer.classList.remove('fade-out');
                loadingMessage.style.display = 'block';
                loadingMessage.classList.add('fade-in');

                setTimeout(function() {
                    loadingMessage.classList.remove('fade-in');
                    loadingMessage.classList.add('fade-out');

                    setTimeout(function() {
                        loadingMessage.style.display = 'none';
                        loadingMessage.classList.remove('fade-out');
                        mainMenu.style.display = 'block';
                        mainMenu.classList.add('fade-in');
                        document.getElementById('input1').focus();
                    }, 1000);
                }, 1500);
            }, 1000);
        } else {
            errorMessage.style.display = 'block';
        }
    });
    // i think this just makes the whole code system work. i think.
    document.getElementById('submit-button').addEventListener('click', function() { 
        checkCode();
    
    });

    function checkCode() {
        const code = [
            document.getElementById('input1').value,
            document.getElementById('input2').value,
            document.getElementById('input3').value,
            document.getElementById('input4').value,
            document.getElementById('input5').value
        ].join('');

        const pageId = codeMap[code];


        const mainMenu = document.getElementById('main-menu');
        const aubrnPage = document.getElementById('aubrn-page');
        const aubrnPage1 = document.getElementById('aubrn-page1');
        // FUCK THAT SHIT UP
        if (code === 'aubrn') { 
            setTimeout(() => {
            
                setTimeout(() => {
                    mainMenu.style.display = 'none';
                    aubrnPage1.style.display = 'block';
                

                    setTimeout(() => {
                    

                        setTimeout(() => {
                            aubrnPage1.style.display = 'none';
                            aubrnPage.style.display = 'block';
                        

                            setTimeout(() => {
                                alert('040825: continuity error!')
                                window.location.href = "about:blank";
                            }, 4000);
                        }, 1000);
                    }, 1000);
                }, 1000);
            }, 1000);
        } else if (pageId && isUser2 === false) {
            fadeToPage(pageId);
        } else if (pageId && isUser2 === true) {
            fadeToPage(pageId + '2')
        } else{
            // handles invalid codes
            alert("Invalid code");
        }
    }
    document.addEventListener("click", (event) => {
        // if its a back button, it works
        if (!event.target.classList.contains("back-button")) return;

        // grab the ID
        const pageId = event.target.dataset.page;

        // go back to main
        fadeBackToMenu(pageId);
    });
    const inputs = ["input1", "input2", "input3", "input4", "input5"];

    inputs.forEach((id, index) => {
        const field = document.getElementById(id);

        // i dont know how i thought this was mobile support, this is just the code enter system
        field.addEventListener("input", e => {
            e.target.value = e.target.value.toLowerCase();
            if (e.target.value.length === 1 && inputs[index + 1]) {
                document.getElementById(inputs[index + 1]).focus();
            }
        });

        // we're going back in text to the first input to get typos off the menu
        field.addEventListener("keydown", e => {
            //if (e.key === "Backspace") {
                // this singluar millisecond fixes the entire issue of the last letter being skipped. thank you javascript
               // wait(1).then(() => { document.getElementById(inputs[index - 1]).focus(); });
           // }
            if (e.key === "Enter") {
                checkCode();
            }
            if (e.key === "Backspace" && e.target.value === "" && index > 0) {
                document.getElementById(inputs[index - 1]).focus();
            }
        });
    });
}

// starts the main function on the power button clic- ahem, i mean, turns on the terminal

const powerButton = document.querySelector('.power-btn');
const content = document.querySelector('.screen');
const osLogo = document.querySelector('.os-logo');
const flashWarning = document.querySelector('.flash-warning');

powerButton.addEventListener('click', () => {
    content.classList.add('animate');
    osLogo.classList.add('animate');
    powerButton.classList.add('used');
    flashWarning.classList.add('used');
    main();
});

function logOut() { 
    const mainMenu = document.getElementById('main-menu');
    const page = document.getElementById('login-container');
    mainMenu.classList.add('fade-out');
    isUser2 = false;


    setTimeout(() => {
        mainMenu.style.display = 'none';
        document.getElementById("Welcome").textContent = "Welcome, Dr. Ghiles.";
        page.style.display = 'block';
        page.classList.add('fade-in');
        mainMenu.classList.remove('fade-out');
    }, 1000);
}
