import { Component } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';
import { OnInit } from '@angular/core';

@Component({
  selector: 'app-userlist',
  templateUrl: './userlist.component.html',
  styleUrl: './userlist.component.css'
})
export class UserlistComponent implements OnInit {

  userlist:any[]=[]

  constructor(private api:AdminApiService){

  }

  ngOnInit(): void {
    
    this.api.userListApi().subscribe({
      next:(res:any)=>{
        this.userlist=res
      }
      ,error:(err:any)=>{
        console.log(err)
      }
    })
  }



}
