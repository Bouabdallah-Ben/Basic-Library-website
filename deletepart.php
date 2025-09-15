<?php
// Check if the book existe
if ($_SERVER["REQUEST_METHOD"] == "POST" ) {
    $conn = mysqli_connect("localhost", "root", "", "librery_personnel");
    $type = $_POST['type'];
    if($type === 'book'){
        $code_book = $_POST['id'];
        // Delete  from relation table
        $sql_delete_relations = "DELETE FROM relation WHERE code_book='$code_book'";
        
        
        if ($conn->query($sql_delete_relations) === TRUE) {
            // Delete the book from books table
            $sql_delete_book = "DELETE FROM books WHERE code_book='$code_book'";
            $conn->query($sql_delete_book);
            echo 'book deleted successfully';
            exit(); 
        } else {
            echo "Error deleting book: " . $conn->error;
        }
    }else if($type==='author'){
        $id_author = $_POST['id'];
        // Delete  from relation table
        $sql_delete_relations = "DELETE FROM relation WHERE id_author='$id_author'";
        
        if ($conn->query($sql_delete_relations) === TRUE) {
            // Delete the author from authors table
            $sql_delete_author = "DELETE FROM authors WHERE id_author='$id_author'";
            $conn->query($sql_delete_author);
            echo 'author deleted successfully';
            exit(); 
        } else {
            echo "Error deleting book: " . $conn->error;
        }
    }
    
    
    
} 
