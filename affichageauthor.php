<?php
$servername = "localhost";
$username = "root";
$password = ""; 
$dbname = "librery_personnel";
$conn = mysqli_connect($servername, $username, $password, $dbname);
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
function AllAuthors($conn) {
    $sql = "SELECT * FROM authors";
    $result = mysqli_query($conn, $sql);
    $authors = [];
    if (mysqli_num_rows($result) > 0) {
        while($row = mysqli_fetch_assoc($result)) {
            $authors[] = $row;
        }
    }
    return $authors;  
}
// lister all authors
function displayAuthors($authors) {
    if (!empty($authors)) {
        echo json_encode($authors); 
    } else {
        echo "No books found.";
    }
}
//appler la fontion pour lister les  authors
$authors = AllAuthors($conn);
displayAuthors($authors);
mysqli_close($conn); // Close database
?>
