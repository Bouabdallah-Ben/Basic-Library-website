
// display the books side **************************************************************************************
if(document.title==="My Library"){
    displayBooks();
}else{
    displayAuthors();
}
let booksData;
function displayBooks(){
    request = new XMLHttpRequest();
    request.open('POST', 'affichage.php'); 
    request.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');


    var productSpan = document.querySelector('.productS');
    var filterSpan = document.querySelector('.filter');

    var authorsData;
    request.onreadystatechange = function(){

        if(request.status ===200 && request.readyState === 4 ){

            booksData = JSON.parse(request.responseText);
            booksData.forEach(function(item) {
                // Create main div
                var mainDiv = document.createElement('div');
                mainDiv.classList.add('mainP', 'btn', 'blur');

                // Create checkbox
                var checkbox = document.createElement('input');
                checkbox.setAttribute('type', 'checkbox');
                checkbox.classList.add('chooseB');
                mainDiv.appendChild(checkbox);

                // Create image
                var image = document.createElement('img');
                image.setAttribute('src', 'pictures/picture.png');
                image.setAttribute('alt', '');
                mainDiv.appendChild(image);

                // Create span for text content
                var textSpan = document.createElement('span');

                // Create book title
                var title = document.createElement('h3');
                title.textContent = item.title.toUpperCase() ;
                textSpan.appendChild(title);
            
                // Create book year
                var year = document.createElement('h3');
                year.textContent =  item.eddition_year ;
                textSpan.appendChild(year);

                var idPara = document.createElement('p');
                idPara.textContent =  item.code_book;
                textSpan.appendChild(idPara);

                // Create author and id paragraphs
                var authorPara = document.createElement('p');
                if(item.authors === null){
                    authorPara.textContent =  'NO AUTHOR';
                }else
                authorPara.textContent =  item.authors.toUpperCase();
                textSpan.appendChild(authorPara);



                mainDiv.appendChild(textSpan);

                // Create pencil and trash images
                var pencilImage = document.createElement('img');
                pencilImage.setAttribute('src', 'pictures/pencil.png');
                pencilImage.setAttribute('alt', '');
                pencilImage.classList.add('cursor');
                mainDiv.appendChild(pencilImage);

                var trashImage = document.createElement('img');
                trashImage.setAttribute('src', 'pictures/trash.png');
                trashImage.setAttribute('alt', '');
                trashImage.classList.add('cursor');
                mainDiv.appendChild(trashImage);
            
                // Append the main div to the product span
                productSpan.appendChild(mainDiv);

            });
            displayAuthors();
            check();
            deleteOne();
            edit();
        }else {
            console.error('Error fetching search results:', request.statusText);
        }       
    }

    request.send();
}


//go to the books page
function goToBook(){
    window.location.href="project.html"
}

//go to the authors page
function goToAuthor(){
    window.location.href="authors.html"
}

// show the filter side when the user clicks on the filter icon
function filter(){
    filterE = document.getElementsByClassName("filter")[0];
    third = document.getElementsByClassName("third")[0];
    if(filterE.style.display === "none"){
        filterE.style.display="inline";
        third.style.gridTemplateColumns = "2fr 4fr";
    }else{
        filterE.style.display="none";
        third.style.gridTemplateColumns = "1fr";
        mainPs = document.querySelectorAll(".mainP");
        mainPs.forEach((mainP)=>{
            mainP.style.display = "grid";
        });
    }
}

// a function that search for a book by the name of its author
function filterA(){
    authors = document.querySelectorAll(".author");
    
    authors.forEach(function(author){
        author.addEventListener('click',()=>{
            searchs[0].value = "";
            selectedA = author.querySelector("h3").textContent;
            books = document.querySelectorAll(".mainP");
            books.forEach(function(book){
                nameA = book.querySelectorAll("p")[1].textContent;
                if(nameA.includes(selectedA)){
                    book.style.display = 'grid'; 
                }else{
                    book.style.display = 'none'; 
                }
            });
        });
    });
}

//search side **********************************************************************************************************
//search for a book or an author
var searchs = document.querySelectorAll("input[placeholder='search']");

searchs.forEach(function(search){
    search.addEventListener("keyup", function() {
        if(search == searchs[0]) {
            var bookDivs = document.querySelectorAll('.mainP');
        } else if(search == searchs[1]){
            var bookDivs = document.querySelectorAll('.author');
        }
        
        var query = search.value.toUpperCase();
        
        bookDivs.forEach(function(bookDiv) {
            var bookName = bookDiv.querySelector('h3').innerHTML;
            if (bookName.startsWith(query)) {
                bookDiv.style.display = 'grid'; 
            } else {
                bookDiv.style.display = 'none'; 
            }
        });
    });
});

//add a book side*******************************************************************************************************
//show the add window when click on add button

addForm = document.querySelector("#addForm");
authorInp = document.getElementById("bookA");
authorsDiv = document.querySelector('.authorsA');
addBtn = document.querySelector('#addAuthor');

function showAddW(){
    if(document.title === 'My Library'){
        win = document.querySelector(".addWindow");
        win.style.visibility = "visible";
        addBtn.addEventListener('click',clickAddA);
        addForm.addEventListener("submit",submitAdd);
    }else{
        winA = document.querySelector(".addWindowA");
        winA.style.visibility = "visible";
        addAForm = document.querySelector('#addA');
        addAForm.addEventListener('submit',submitAuthor);
    }
}

// add an author in the authors div when click
function clickAddA(){
    authorA = document.createElement('h3');
    authorA.textContent = authorInp.value.toUpperCase();
    authorsDiv.appendChild(authorA);
    document.getElementById("bookA").value = "";
    removeA();
}

// put the data in variables and call the request function
function submitAdd(event){
    event.preventDefault();
    nameB = document.getElementById('bookN').value; 
    bookY = document.getElementById('bookY').value;
    bookId = document.getElementById('bookId').value;
    
    authorsAdded = document.querySelector('.authorsA').querySelectorAll('h3');
    var authorsIds = [];
    
    authorsAdded.forEach((author)=>{
        authorsData.forEach((authorExists)=>{
            fullN = authorExists.nom + ' ' + authorExists.prenom;
            if(author.textContent === fullN.toUpperCase()){
                authorsIds.push(parseInt(authorExists.id_author));
                
            }
        });
        
    });

    if (!nameB || !bookY || !bookId || authorsIds.length===0 || verify(bookId)) {
        alert('error you should write something and an existing authors and a unique Id');
        return;
    }else{
        addReq(nameB,bookY,bookId,authorsIds);
    
    }

    
}

// remove an author when click on it
function removeA(){
    addedA = authorsDiv.querySelectorAll('h3');
    addedA.forEach((author)=>{
    author.addEventListener('click',()=>{
        author.remove();
    });
});
}

// add Request
function addReq(nameB,bookY,bookId,authorsIds){
    addBookR = new XMLHttpRequest();
    addBookR.open('POST', "sais.php"); 
    addBookR.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
            
    addBookR.onreadystatechange = function() {

        if (addBookR.status === 200 && addBookR.readyState === 4) {
            console.log("added succ");
            location.reload();
        } else {
            console.error('Error fetching search results:', addBookR.statusText);
        }
    };
    addBookR.send('code_book=' + encodeURIComponent(bookId)+ '&eddition_year='+encodeURIComponent(bookY) + '&title='+encodeURIComponent(nameB)+'&authors='+encodeURIComponent(authorsIds));
}

//hide the add window
function hideAddW(){
    
    if(document.title === 'My Library'){
        win = document.querySelector(".addWindow");
        win.style.visibility = "hidden";
        document.getElementById('bookN').value = "";
        document.getElementById('bookY').value = "";
        document.getElementById('bookId').value = "";
        document.getElementById("bookA").value = "";
        document.getElementById('bookId').style.pointerEvents = 'all';
        authorsAdded = authorsDiv.querySelectorAll('h3');
        authorsAdded.forEach((author)=>{
            author.remove();
        });
        addForm.removeEventListener("submit",submitAdd);
        addBtn.removeEventListener('click',clickAddA);
    }else{
        win = document.querySelectorAll(".addWindowA");
        win[0].style.visibility = "hidden";
        win[1].style.visibility = "hidden";
        document.getElementById('authorFn').value = "";
        document.getElementById('authorLn').value = "";
        document.getElementById('authorId').value = "";
        document.getElementById('authorFnE').value = "";
        document.getElementById('authorLnE').value = "";
        document.getElementById('authorIdE').value = "";
    }
    

}

//verify if the id exists
function verify(id){
    const mainPs = document.querySelectorAll('.mainP');
    return Array.from(mainPs).some(mainP => {
        const item = mainP.querySelector('p').textContent;
        console.log(item);
        if(id == item) {
            console.log(mainP);
            return true;
        }
    });
    
}

//edit a book side **************************************************************************************************
//to check if the user clicks on the pensil button
editForm = document.getElementById('editForm');
authorsDivE = document.querySelector('.authorsAE');
addBtnE = document.querySelector('#addAuthorE');
authorInpE = document.getElementById("bookAE");

function edit(){
    let edits = document.querySelectorAll('img[src="pictures/pencil.png"]');

    edits.forEach(function(edit){
        edit.addEventListener('click',function(){
            win = document.querySelectorAll(".addWindow")[1];
            win.style.visibility = "visible";
            mainDiv = edit.parentElement;
            document.getElementById('bookNE').value = mainDiv.querySelector('h3').textContent; 
            document.getElementById('bookYE').value = parseInt(mainDiv.querySelectorAll('h3')[1].textContent);
            document.getElementById('bookIdE').value = parseInt(mainDiv.querySelector('p').textContent);
            document.getElementById('bookIdE').style.pointerEvents = 'none';
            authorsOfB = mainDiv.querySelectorAll('p')[1].textContent.split(" , ");
            console.log(authorsDivE);
            authorsOfB.forEach((author)=>{
                authorE = document.createElement('h3');
                authorE.textContent = author;
                authorsDivE.appendChild(authorE);
                removeAE();
            })
            addBtnE.addEventListener('click',addAE);
            
            editForm.addEventListener("submit",submitBookE);
        })
    })
}

//add the author to the authors div
function addAE(){
    authorA = document.createElement('h3');
    authorA.textContent = authorInpE.value.toUpperCase();
    authorsDivE.appendChild(authorA);
    document.getElementById("bookAE").value = "";
    removeAE();
}

//remove the author from the authors edit div when click on it
function removeAE(){
    addedA = authorsDivE.querySelectorAll('h3');
    addedA.forEach((author)=>{
    author.addEventListener('click',()=>{
        author.remove();
    });
});
}

// put the info in variables when submit and call the request function
function submitBookE(event){
    event.preventDefault();
    nameB = document.getElementById('bookNE').value; 
    bookY = document.getElementById('bookYE').value;
    bookId = document.getElementById('bookIdE').value;
    
    authorsAdded = document.querySelector('.authorsAE').querySelectorAll('h3');
    var authorsIds = [];
    
    authorsAdded.forEach((author)=>{
        authorsData.forEach((authorExists)=>{
            fullN = authorExists.nom + ' ' + authorExists.prenom;
            if(author.textContent === fullN.toUpperCase()){
                authorsIds.push(parseInt(authorExists.id_author));
                
            }
        });
        
    });
    if (!nameB || !bookY || !bookId || authorsIds.length===0) {
        alert('error you should write something and an existing authors');
        return;
    }else{
        editReq(nameB,bookY,bookId,authorsIds);
    
    }
}

//edit book request
function editReq(nameB,bookY,bookId,authorsIds){
    editBookR = new XMLHttpRequest();
    editBookR.open('POST', "moddifbook.php"); 
    editBookR.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
            
    editBookR.onreadystatechange = function() {

        if (editBookR.status === 200 && editBookR.readyState === 4) {
            console.log("added succ");
            location.reload();
        } else {
            console.error('Error fetching search results:', editBookR.statusText);
        }
    };
    editBookR.send('code_book=' + encodeURIComponent(bookId)+ '&eddition_year='+encodeURIComponent(bookY) + '&title='+encodeURIComponent(nameB)+'&authors='+encodeURIComponent(authorsIds));
}

//hide the edit window
function hideEditW(){
    win = document.querySelectorAll(".addWindow")[1];
    win.style.visibility = "hidden";
    document.getElementById('bookNE').value = "";
    document.getElementById('bookYE').value = "";
    document.getElementById('bookIdE').value = "";
    document.getElementById("bookAE").value = "";
    authorsAdded = authorsDivE.querySelectorAll('h3');
    authorsAdded.forEach((author)=>{
        author.remove();
    });
    addBtnE.removeEventListener('click',addAE);
    editForm.removeEventListener("submit",submitBookE);
}

//delete books and authors side *********************************************************************************
//show the confermation delete window
function showDltW(){
    win = document.querySelector(".deleteW");
    win.style.visibility = "visible";
}

//hide the confermation delete window
function hideDltW(){
    win = document.querySelector(".deleteW");
    win.style.visibility = "hidden";
}

//to check if the user click on the trash button
function deleteOne(){
    let dlts = document.querySelectorAll('img[src="pictures/trash.png"]');
    if(document.title === 'My Library') type = 'book';
    else type = 'author';
    dlts.forEach(function(dlt){
        dlt.addEventListener('click',function(){
            document.querySelector(".deleteW").style.visibility = "visible";
            var bookDiv = this.parentNode;
            var id = bookDiv.querySelector('p').textContent;
            yesBtn = document.querySelector("input[value='YES']");
            yesBtn.onclick = function(){
                deleteReq(id,type);
            }
        })
    })
}

//this function is to check the changes in all checkboxes
function check(){
    let checkboxes = document.querySelectorAll("input[type='checkbox']");
    var dltBtn = document.getElementById("dele");

    checkboxes.forEach(function(checkbox){
        checkbox.addEventListener('change',function(){
            if(atLeastOne(checkboxes)){
                dltBtn.style.visibility="visible";
                dltBtn.onclick = function(){
                    if(document.title === 'My Library') type = 'book';
                    else type = 'author';
                    document.querySelector(".deleteW").style.visibility = "visible";
                    yesBtn = document.querySelector("input[value='YES']");
                    yesBtn.onclick = function(){
                        checkboxes.forEach(function(chkbx){
                            if(chkbx.checked){
                                var mainDiv = chkbx.parentNode;
                                var id = mainDiv.querySelector('p').textContent;
                                deleteReq(id,type);
                            }
                        })
                    }
                }
            } else {
                dltBtn.style.visibility="hidden";
            }
        });
    });
}

//check if at least one of the checkboxes is checked
function atLeastOne(checkboxes){
    for(i=0;i<checkboxes.length;i++){
        if(checkboxes[i].checked) return true;
    }
    return false;
}

// send a delete request
function deleteReq(id,type){
    deletR = new XMLHttpRequest();
    deletR.open('POST', 'deletepart.php'); 
    deletR.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    
    deletR.onreadystatechange = function(){
        if(deletR.status ===200 && deletR.readyState === 4){
            location.reload();
        }else {
            console.error('Error fetching search results:', deletR.statusText);
        }
    }
    deletR.send('id=' + encodeURIComponent(id)+'&type='+ encodeURIComponent(type));

}

//display authors side *******************************************************************************************
// a function that display the authors in the filter side
function displayAuthors(){
    xhr = new XMLHttpRequest();
    xhr.open('POST', 'affichageauthor.php'); 
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
    
    xhr.onreadystatechange = function(){
        if(xhr.status ===200 && xhr.readyState === 4 ){
            authorsData = JSON.parse(xhr.responseText);
            console.log(authorsData);
            if(document.title === "My Library"){
                var filterSpan = document.querySelector('.filter');
    
                authorsData.forEach(function(item) {
                    // Create author div
                    var authorDiv = document.createElement('div');
                    authorDiv.classList.add('author');
                
                    // Create user image for author div
                    var authorImg = document.createElement('img');
                    authorImg.setAttribute('src', 'pictures/user.png');
                    authorImg.setAttribute('alt', '');
                    authorDiv.appendChild(authorImg);
                
                    // Create h3 for author name
                    var authorH3 = document.createElement('h3');
                    authorH3.textContent = item.nom.toUpperCase() + ' ' + item.prenom.toUpperCase();
                    authorDiv.appendChild(authorH3);

                    // Create p for id
                    var idPara = document.createElement('p');
                    idPara.textContent =  item.id_author;
                    authorDiv.appendChild(idPara);
                
                    // Append author div to filter span
                    filterSpan.appendChild(authorDiv);

                });
                filterA();
            }else{
                // Sample array of objects with id_author, nom, and prenom properties

                var productSpan = document.querySelector('.productS');

                authorsData.forEach(function(author) {
                    // Create mainP div
                    var mainDiv = document.createElement('div');
                    mainDiv.classList.add('mainP', 'btn', 'blur');
                    
                    // Create checkbox
                    var checkbox = document.createElement('input');
                    checkbox.setAttribute('type', 'checkbox');
                    checkbox.classList.add('chooseB');
                    mainDiv.appendChild(checkbox);
                    
                    // Create user image
                    var userImg = document.createElement('img');
                    userImg.setAttribute('src', 'pictures/user.png');
                    userImg.setAttribute('alt', '');
                    mainDiv.appendChild(userImg);
                    
                    // Create span
                    var span = document.createElement('span');

                    // Create h3 for author name
                    var authorName = document.createElement('h3');
                    authorName.textContent = author.prenom.toUpperCase() + ' ' + author.nom.toUpperCase();
                    span.appendChild(authorName);
                    
                    // Create div for additional content (id)
                    var additionalContent = document.createElement('div');
                    span.appendChild(additionalContent);

                    // Create p for id
                    var idPara = document.createElement('p');
                    idPara.textContent =  author.id_author;
                    span.appendChild(idPara);

                    // Append span to mainP div
                    mainDiv.appendChild(span);

                    // Create pencil image
                    var pencilImg = document.createElement('img');
                    pencilImg.setAttribute('src', 'pictures/pencil.png');
                    pencilImg.setAttribute('alt', '');
                    mainDiv.appendChild(pencilImg);
                    
                    // Create trash image
                    var trashImg = document.createElement('img');
                    trashImg.setAttribute('src', 'pictures/trash.png');
                    trashImg.setAttribute('alt', '');
                    mainDiv.appendChild(trashImg);

                    // Append mainP div to productS div
                    productSpan.appendChild(mainDiv);
                });
                check();
                deleteOne();
                editA();

            }
        }
    }
    xhr.send();
}

//add an author side **********************************************************************************************
//send the info of the author when submit
function submitAuthor(event){
    event.preventDefault();
    idAForm = document.querySelector('#authorId').value;
    nomAFrom = document.getElementById('authorFn').value;
    prenomAForm = document.getElementById('authorLn').value;
    if(verify(idAForm) || !nomAFrom || !prenomAForm){
        alert('error you should write something and write a unique id');
        return;
    }else{
        addAuthorR = new XMLHttpRequest();
        addAuthorR.open('POST', "saisAuthor.php"); 
        addAuthorR.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');

        addAuthorR.onreadystatechange = function() {
            if (addAuthorR.status === 200 && addAuthorR.readyState === 4) {
                console.log("added succ");
                location.reload();
            } else {
                console.error('Error fetching search results:', addAuthorR.statusText);
            }
        };
        addAuthorR.send('id_author=' + encodeURIComponent(idAForm)+ '&nom='+encodeURIComponent(nomAFrom) + '&prenom='+encodeURIComponent(prenomAForm));
    }
}

//edit authors side ***********************************************************************************************
//to check if the user clicks on the pensil button for authors
editFormA = document.querySelectorAll('form')[1];

function editA(){
    let edits = document.querySelectorAll('img[src="pictures/pencil.png"]');
    
    edits.forEach(function(edit){
        edit.addEventListener('click',function(){
            win = document.querySelectorAll(".addWindowA")[1];
            win.style.visibility = "visible";
            mainDiv = edit.parentElement;
            nameA = mainDiv.querySelector('h3').textContent.split(' ');
            document.getElementById('authorFnE').value = nameA[1]; 
            document.getElementById('authorLnE').value = nameA[0];
            document.getElementById('authorIdE').value = parseInt(mainDiv.querySelector('p').textContent);
            document.getElementById('authorIdE').style.pointerEvents = 'none';

            editFormA.addEventListener("submit",submitAuthorE);
        })
    })
}

function submitAuthorE(event){
    event.preventDefault();
    nom = document.getElementById('authorFnE').value;
    prenom = document.getElementById('authorLnE').value;
    id = document.getElementById('authorIdE').value;
    if(!nom || !prenom){
        alert('error you should write something ');
        return;
    }else{
        editAuthorR = new XMLHttpRequest();
        editAuthorR.open('POST', "modiffauthor.php"); 
        editAuthorR.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
                
        editAuthorR.onreadystatechange = function() {
    
            if (editAuthorR.status === 200 && editAuthorR.readyState === 4) {
                console.log("added succ");
                location.reload();
            } else {
                console.error('Error fetching search results:', editAuthorR.statusText);
            }
        };
        editAuthorR.send('nom=' + encodeURIComponent(nom)+ '&prenom='+encodeURIComponent(prenom) + '&id_author='+encodeURIComponent(id));
    
    }
}