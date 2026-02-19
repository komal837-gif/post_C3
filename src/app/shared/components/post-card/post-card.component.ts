import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { PostService } from '../../services/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { filter, switchMap } from 'rxjs';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input() postObj!:Ipost
  constructor(private postService:PostService, private matDialog:MatDialog) { }

  ngOnInit(): void {
  console.log(this.postObj);
  
  }

  onEdit(post:Ipost){
    this.postService.EditObj(post)
  }

  onRemove(post:Ipost){
    let matConfig = new MatDialogConfig()
    matConfig.width = '500px',
    matConfig.disableClose = true,
    matConfig.data =`Are you sure, You want to remove this post with id ${post.id}??`
    let matDialogRef = this.matDialog.open(GetConfirmComponent,matConfig)
    matDialogRef.afterClosed()
      .pipe(
        filter(res=>res === true),
        switchMap(()=>{
          return this.postService.removePost(post.id)
        })

      ).subscribe(res=>{
        this.postService.RemoveId(post.id)
   
      })
  }

}
