// ==UserScript==
// @name         Login Shortcuts
// @namespace    http://tampermonkey.net/
// @version      2025-07-03
// @description  try to take over the world!
// @author       You
// @match        https://rtippelt-win.disco.lab:*/oauth2Server/login*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=disco.lab
// @grant        none
// ==/UserScript==

function loginAs(user, pw) {
    document.querySelector('#username').value = user;
    document.querySelector('#password').value = pw;

    document.querySelector('#loginbtn').click();
}


(function() {
    'use strict';
    {
        const button = document.createElement('button');
        button.setAttribute('class', 'btn btn-secondary btn-block');
        button.innerHTML = 'admin';
        button.onclick = () => loginAs('admin', 'adm1n');
        document.querySelector('.btnDiv').appendChild(button);
    }
    {
        const button = document.createElement('button');
        button.setAttribute('class', 'btn btn-secondary btn-block');
        button.innerHTML = 'Super 2';
        button.onclick = () => loginAs('Super 2', 'adm1n');
        document.querySelector('.btnDiv').appendChild(button);
    }
})();
