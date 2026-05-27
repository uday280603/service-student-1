import { NgFor } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from '../../service/studentService.service';
import { SnackbarService } from '../../service/snackbar.service';
import { Istudent } from '../../model/Istudent';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss'],
})
export class StudentFormComponent implements OnInit {
  isInEditMode: boolean = false;
  editObjToPatch !: Istudent;
  @ViewChild('studentForm') studentForm!: NgForm;

  constructor(
    private _studentService: StudentService,
    private _snackbar: SnackbarService,
  ) {}

  ngOnInit(): void {

    this.getEditObj()
  }

  onAddStudent() {
    if (this.studentForm.valid) {
      let NEW_OBJ: Istudent = {
        ...this.studentForm.value,
        // isActive: this.studentForm.value.isActive === 'true' ? true : false,
        stdId: Date.now(),
      };
      this._studentService.createNewStudent(NEW_OBJ).subscribe({
        next: (data) => {
          this._snackbar.openSnackbar(data.msg);
          this.studentForm.reset();
          console.log(this.studentForm);
        },
        error: (err) => {
          this._snackbar.openSnackbar(err);
        },
      });
    }
  }

  getEditObj(){
    this._studentService.editObjObs.subscribe({
      next : data =>{
        this.editObjToPatch = data;
        this.studentForm.form.patchValue(data);
        this.isInEditMode = true;
      }
    })
  }

  onUpdate(){
    if(this.studentForm.valid){
      let UPDATED_OBJ : Istudent ={
         ...this.studentForm.value,
        // isActive: this.studentForm.value.isActive === 'true' ,
        stdId: this.editObjToPatch.stdId,

      }
      console.log(UPDATED_OBJ);
      
      this._studentService.onUpdate(UPDATED_OBJ)
      .subscribe({
        next : data =>{
          this._snackbar.openSnackbar(data.msg);
          this.isInEditMode = false;
          this.studentForm.reset()
        },
        error : err =>{
            this._snackbar.openSnackbar(err)
        }
      })
    }
  }


}
