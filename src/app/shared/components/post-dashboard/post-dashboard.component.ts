import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../models/post';
import { SnackBarService } from '../../services/snack-bar.service';

@Component({
  selector: 'app-post-dashboard',
  templateUrl: './post-dashboard.component.html',
  styleUrls: ['./post-dashboard.component.scss']
})
export class PostDashboardComponent implements OnInit {
postArr:Array<Ipost> = []
  constructor(private postService:PostService, 
    private snack:SnackBarService
  ) { }

  ngOnInit(): void {
    this.getAllPosts()
    this.getNewPost()
    this.getUpdatedPost()
    this.RemovePost()
  }

  getAllPosts(){
    this.postService.fetchAllPosts().subscribe({
      next:data=>{
        this.postArr = data;
        this.snack.showSuccessMsg(`All ${data.length} posts are fetched successfully!!😎`)
      },
      error:err=>{
        this.snack.showError(`${err.startText}!!😐`)
      }
    })
  }

  getNewPost(){
    this.postService.emitNewPost$.subscribe({
      next:data=>{
        this.postArr.unshift(data)
        this.snack.showSuccessMsg(`The post with id ${data.id} is added successfully!!😎`)
      },error:err=>{
        this.snack.showError(`${err.startText}!!😐`)
      }
    })
  }

  getUpdatedPost(){
    this.postService.emitUpdatedObj$.subscribe({
      next:data=>{
        let getIndex = this.postArr.findIndex(post=> post.id === data.id)
        this.postArr[getIndex] = data;
        this.snack.showSuccessMsg(`The post with id ${data.id} is removed successfully!!😎`)
      },error:err=>{
        this.snack.showError(`${err.startText}!!😐`)
      }
    })
  }

  RemovePost(){
    this.postService.emitRemoveId$.subscribe({
      next:data=>{
        let getIndex = this.postArr.findIndex(post=>post.id === data)
        this.postArr.splice(getIndex,1)
        this.snack.showSuccessMsg(`The post with id ${data} is removed successfully!!😎`)
      },error:err=>{
          this.snack.showError(`${err.startText}!!😐`)
      }
    })
  }

  trackById(index:number,post:Ipost){
    return post.id
  }

}
