
export const dashboard = async(req,res) => {
   res.render('admin/dashboard',{success:req.flash('success'),error : req.flash('errors')});
}
