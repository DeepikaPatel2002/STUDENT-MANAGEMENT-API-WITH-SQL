

const db = require('./utils/db-connection');

exports.addStudent= async (req,res)=>{

     const{name,email,age}=req.body;
 
      try{

        await db.execute('INSERT INTO students (name,email,age) VALUES (?,?,?)',[name,email,age]);
         res.status(201).json({message:'user added successfully!'});
      }
      catch(err){

          res.status(500).json({error:err.message});
      }

}

exports.getStudent= async (req,res)=>{

    try{

       const[rows]= await db.execute('SELECT * FROM  students');
        res.status(200).json(rows);
    }
    catch(err){
         res.status(500).json({error:err.message});
    }
}

exports.getStudentByID=async (req,res)=>{

        const id=req.params.id;

        try{

            const[rows] = await db.execute('SELECT * FROM students WHERE id=?',[id]);
            if(rows.length===0){
                return;
            }
            res.status(404).json({message:'Student not found'});
            res.status(200).json(rows[0]);
        }

        catch(err){
            res.status(500).json({error:err.message});
        }
};

exports.updateStudentByID=async (req,res)=>{

     const id = req.params.id;
     const{name,email,age}=req.body;

     try{

        const[result] = await db.execute('UPDATE students SET name=? , email=?, age=? WHERE id=?',[name,email,age,id]);
         if(result.affectedRows===0){
             return res.status(404).json({message:'Student not found!'});
            
         }
          console.log(`Updated student ID : ${id}`);
             res.status(200).json({message:"student updated successfully"});
     }
     catch(err){

         res.status(500).json({error:err.message});
     }
}

exports.deleteStudentByID= async (req,res)=>{

  const id= req.params.id;
   
  try{

     const[result] = await db.execute('DELETE FROM students WHERE id =?',[id]);

      if(result.affectedRows===0){
        return res.status(404).json({message:'Student not found'});
       
      }
       console.log(`Deleted student id : ${id}`);
        res.status(200).json({message:'Student deleted success'});
  }
   catch(err){
     res.status(500).json({error:err.message});
   }
}