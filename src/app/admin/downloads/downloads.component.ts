import { Component } from '@angular/core';
import { AdminApiService } from '../../services/admin-api.service';
import { OnInit } from '@angular/core';


@Component({
  selector: 'app-downloads',
  templateUrl: './downloads.component.html',
  styleUrl: './downloads.component.css'
})
export class DownloadsComponent implements OnInit {

  downloads:any[]=[]

  constructor(private api:AdminApiService){}

  ngOnInit(): void {
    this.api.getDownloadList().subscribe({
      next:(res:any)=>{
        this.downloads=res
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }

}
