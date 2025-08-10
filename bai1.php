<?php
    header('Content-Type: application/json');


    $nameData = "data.json";

    $data = json_decode(file_get_contents($nameData), true);
 
    if($_SERVER['REQUEST_METHOD'] === "GET"){
          echo json_encode($data);
    }
    if($_SERVER["REQUEST_METHOD"] === "DELETE"){
        $dataInput = json_decode(file_get_contents('php://input'));
        $idClient = $dataInput->id;
    $filter = array_filter($data, function($value) use($idClient){
          return $value['id'] != $idClient;
        });
        // thực hiện đánh dấu lại số thứ tự 
        $newValue = array_values($filter);
        file_put_contents('data.json',  json_encode($newValue) );
        

    }
    if($_SERVER['REQUEST_METHOD'] === "POST"){
        $dataInput = json_decode(file_get_contents('php://input'), true);
        $fullname = $dataInput['fullname'];
        $age = $dataInput['age'];

        $newId = count($data) > 0 ? max(array_column($data, 'id')) + 1 : 1;

        $data[] = [
            'id' => $newId,
            'fullname' => $fullname,
            'age' => $age
        ];

        file_put_contents($nameData, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
      
    }
    if($_SERVER['REQUEST_METHOD'] === "PUT"){

            $dataInput = json_decode(file_get_contents('php://input'), true);
            
        $id = $dataInput['id'];
    $fullname = $dataInput['fullname'];
    $age = $dataInput['age'];

            foreach($data as &$item){
                if($id == $item['id']){
                    $item['fullname'] = $fullname;
                    $item['age'] = $age;

                    break;
                }

            }
            unset($item);


            file_put_contents($nameData, json_encode($data,JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
            
    }



?>



































