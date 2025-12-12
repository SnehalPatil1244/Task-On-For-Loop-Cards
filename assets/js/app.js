var cl = console.log;


$(function () {
  $('[data-toggle="tooltip"]').tooltip()
})

 let cardhtml = ''
 for(i = 0; i < posts.length; i++){
	 cardhtml += `
	  <div class="col-md-4 mb-4">
                      <div class="card h-100">
                    <div class="card-header">
                        <h3 class = "mb-0" data-toggle="tooltip" data-placement="top" title="${posts[i].title}">${posts[i].title}</h3>
                    </div>
                    <div class="card-body">
                        <p>${posts[i].body} </p>
                        </div>
                    <div class="card-footer  d-flex justify-content-between">
                        <button class="btn btn-primary ">Edit</button>
                         <button class="btn btn-danger">Remove</button>
                    </div>

                </div>
            </div>
	 `
 }
 
 const postcontainer = document.getElementById('postcontainer')
 
 postcontainer.innerHTML=cardhtml