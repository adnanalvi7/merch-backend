import { User } from '../../modules/user/user.model.mjs';
import { Module } from '../../modules/module/module.model.mjs';
import { UserGroup } from '../../modules/userGroup/userGroup.model.mjs';

export function dbSeed() {
    (async () => {
        var recordCount = await Module.findAll();
        if(recordCount.length <= 0) {
            await Module.create({  
                'name':'Module',
                'description':'Module',
                'status':'1',
                'slug':'module',
                'rights':'[{"method":["POST"],"aclCheck":false,"authCheck":false,"name":"Module List","routes":{"api":":type/:version/module/list","admin":":type/module/list","frontend":"module/list"},"function":"index"},{"method":["GET","POST"],"aclCheck":false,"authCheck":false,"name":"Module Create","routes":{"api":":type/:version/module","admin":":type/module","frontend":"module"},"function":"create"},{"method":["DELETE"],"aclCheck":false,"authCheck":true,"name":"Module Delete","routes":{"api":":type/:version/module/:id","admin":":type/module/:id","frontend":"module/:id"},"function":"delete"},{"method":["PUT","PATCH"],"aclCheck":false,"authCheck":true,"name":"Module Update","routes":{"api":":type/:version/module","admin":":type/module","frontend":"module"},"function":"update"},{"method":["GET"],"aclCheck":false,"authCheck":true,"name":"Module View","routes":{"api":":type/:version/module/:id","admin":":type/module/:id","frontend":"module/:id"},"function":"view"},{"method":["GET"],"aclCheck":false,"authCheck":false,"name":"Module List GET All","routes":{"api":":type/:version/module","admin":":type/module","frontend":"module"},"function":"findAll"}]',
                'createdAt':'2020-08-18 00:00:00',
                'updatedAt':'2020-08-20 11:34:50'
            });
            await Module.create({  
                'name':'User',
                'description':'User',
                'status':'1',
                'slug':'user',
                'rights':'[{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"forgotPassword","name":"User ForgotPassword","routes":{"api":":type/:version/forgotPassword","admin":":type/forgotPassword","frontend":"forgotPassword"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"bulkUpdate","name":"User update many","routes":{"api":":type/:version/user/updateMany","admin":":type/user/updateMany","frontend":"user/updateMany"}},{"method":["PUT","PATCH"],"aclCheck":false,"authCheck":true,"function":"update","name":"User Update","routes":{"api":":type/:version/user","admin":":type/user","frontend":"user"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"create","name":"User Create","routes":{"api":":type/:version/user","admin":":type/user","frontend":"user"}},{"method":["POST"],"aclCheck":false,"authCheck":true,"function":"index","name":"User List","routes":{"api":":type/:version/user/list","admin":":type/user/list","frontend":"user/list"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"verify","name":"Token Verify","routes":{"api":":type/:version/user/verify","admin":":type/user/verify","frontend":"user/verify"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"resetPassword","name":"User Reset Password","routes":{"api":":type/:version/user/resetpassword","admin":":type/user/resetpassword","frontend":"user/resetpassword"}},{"method":["POST"],"aclCheck":false,"authCheck":true,"function":"changePassword","name":"User Change Password","routes":{"api":":type/:version/changepassword","admin":":type/changepassword","frontend":"changepassword"}},{"method":["GET"],"aclCheck":false,"authCheck":true,"name":"User View","routes":{"api":":type/:version/user/:id","admin":":type/user/:id","frontend":"user/:id"},"function":"view"},{"method":["GET"],"aclCheck":false,"authCheck":true,"name":"User Pofile","routes":{"api":":type/:version/user/userProfile/:id","admin":":type/user/userProfile/:id","frontend":"user/userProfile/:id"},"function":"userProfile"},{"method":["DELETE"],"aclCheck":false,"authCheck":true,"name":"User create","routes":{"api":":type/:version/user/:id","admin":":type/user/:id","frontend":"user/:id"},"function":"delete"},{"method":["POST"],"aclCheck":false,"authCheck":false,"name":"otpSent","routes":{"api":":type/:version/user/otpSent","admin":":type/user/otpSent","frontend":"user/otpSent"},"function":"otpSent"},{"method":["POST"],"aclCheck":false,"authCheck":false,"name":"otpVerify","routes":{"api":":type/:version/user/otpVerify","admin":":type/user/otpVerify","frontend":"user/otpVerify"},"function":"otpVerify"},{"method":["PUT"],"aclCheck":false,"authCheck":true,"function":"profileUpdate","name":"Profile Update","routes":{"api":":type/:version/user/profileUpdate","admin":":type/user/profileUpdate","frontend":"user/profileUpdate"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"socialAccount","name":"Social Account","routes":{"api":":type/:version/user/socialAccount","admin":":type/user/socialAccount","frontend":"user/socialAccount"}}]',
                'createdAt':'2020-08-18 08:34:44',
                'updatedAt':'2020-09-03 09:44:24'
            });
            await Module.create({    
                'name':'User Group',
                'description':'User Group (added for changing role to usergroup)',
                'status':'1',
                'slug':'usergroup',
                'rights':'[{"method":["POST"],"aclCheck":false,"authCheck":false,"name":"usergroup Update Many","routes":{"api":":type/:version/usergroup/updateMany","admin":":type/usergroup/updateMany","frontend":"usergroup/updateMany"},"function":"bulkUpdate"},{"method":["POST"],"aclCheck":false,"authCheck":false,"name":"User Group List","routes":{"api":":type/:version/usergroup/list","admin":":type/usergroup/list","frontend":"usergroup/list"},"function":"index"},{"method":["POST"],"aclCheck":false,"authCheck":false,"name":"User Group Create","routes":{"api":":type/:version/usergroup","admin":":type/usergroup","frontend":"usergroup"},"function":"create"},{"method":["GET"],"aclCheck":false,"authCheck":false,"name":"User Group View","routes":{"api":":type/:version/usergroup/:id","admin":":type/usergroup/:id","frontend":"usergroup/:id"},"function":"view"},{"method":["PUT"],"aclCheck":false,"authCheck":false,"function":"update","name":"User Group Update","routes":{"api":":type/:version/usergroup","admin":":type/usergroup","frontend":"usergroup"}},{"method":["DELETE"],"aclCheck":false,"authCheck":false,"function":"delete","name":"Usergroup Delete","routes":{"api":":type/:version/usergroup/:id","admin":":type/usergroup/:id","frontend":"usergroup/:id"}}]',
                'createdAt':'2020-08-19 09:10:12',
                'updatedAt':'2020-08-22 06:17:00'
            });
            await Module.create({
                'name':'Menu',
                'description':'Menu',
                'status':'1',
                'slug':'menu',
                'rights':'[{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"index","name":"Menu List","routes":{"api":":type/:version/menu/list","admin":":type/menu/list","frontend":"menu/list"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"create","name":"Menu Create","routes":{"api":":type/:version/menu","admin":":type/menu","frontend":"menu"}},{"method":["PUT","PATCH"],"aclCheck":false,"authCheck":false,"function":"update","name":"Menu Update","routes":{"api":":type/:version/menu","admin":":type/menu","frontend":"menu"}},{"method":["DELETE"],"aclCheck":false,"authCheck":false,"function":"delete","name":"Menu Delete","routes":{"api":":type/:version/menu/:id","admin":":type/menu/:id","frontend":"menu/:id"}},{"method":["GET"],"aclCheck":false,"_id":{"$oid":"5e5cd09f76921d3df476c1cd"},"authCheck":false,"function":"view","name":"Menu Fetch One","routes":{"api":":type/:version/menu/:id","admin":":type/menu/:id","frontend":"menu/:id"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"name":"Menu Update Many","routes":{"api":":type/:version/menu/updateMany","admin":":type/menu/updateMany","frontend":"menu/updateMany"},"function":"bulkUpdate"}]',
                'createdAt':'2020-08-19 10:56:45',
                'updatedAt':'2020-08-22 06:17:12'
            });
            await Module.create({
                'name':'Permission',
                'description':'Permission',
                'status':'1',
                'slug':'permission',
                'rights':'[{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"create","name":"Permission Create","routes":{"api":":type/:version/permission","admin":":type/permission","frontend":"permission"}},{"method":["POST"],"aclCheck":false,"authCheck":false,"function":"index","name":"Permission List","routes":{"api":":type/:version/permission/list","admin":":type/permission/list","frontend":"permission/list"}},{"method":["GET"],"aclCheck":true,"authCheck":true,"function":"view","name":"Permission View","routes":{"api":":type/:version/permission/:id","admin":":type/permission/:id","frontend":"permission/:id"}}]',
                'createdAt':'2020-08-22 05:56:16',
                'updatedAt':'2020-08-22 05:56:16'
            });
            await Module.create({
                'name':'Plan',
                'description':'Plan',
                'status':'1',
                'slug':'plan',
                'rights':'[{"method":["POST"],"aclCheck":false,"authCheck":true,"function":"index","name":"Plan List","routes":{"api":":type/:version/plan/list","admin":":type/plan/list","frontend":"plan/list"}},{"method":["POST"],"aclCheck":false,"authCheck":true,"function":"create","name":"Plan Create","routes":{"api":":type/:version/plan","admin":":type/plan","frontend":"plan"}},{"method":["PUT","PATCH"],"aclCheck":false,"authCheck":true,"function":"update","name":"Plan Update","routes":{"api":":type/:version/plan","admin":":type/plan","frontend":"plan"}},{"method":["DELETE"],"aclCheck":false,"authCheck":true,"function":"delete","name":"Plan Delete","routes":{"api":":type/:version/plan/:id","admin":":type/plan/:id","frontend":"plan/:id"}},{"method":["GET"],"aclCheck":false,"authCheck":true,"function":"view","name":"Plan Fetch One","routes":{"api":":type/:version/plan/:id","admin":":type/plan/:id","frontend":"plan/:id"}}]',
                'createdAt':'2020-08-22 05:56:16',
                'updatedAt':'2020-08-22 05:56:16'
            });
        }
    
        var recordCount = await UserGroup.findAll();
        if(recordCount.length <= 0) {
            await UserGroup.create({  
                'name':'SuperAdmin',
                'permission':'{"companymanagement":[],"User":["index","view","delete","update","create"],"user":["forgotPassword","bulkUpdate","update","create","index","verify","resetPassword","changePassword","view","userProfile","delete","otpSent","otpVerify","profileUpdate","socialAccount"],"undefined":["view","create","delete","update"],"languages":["index","create","update","view","bulkUpdate","delete"],"region":["view","create","delete","update"],"country":["create","update","index","view","delete","bulkUpdate"],"state":["view","create","delete","update"],"city":["view","create","delete","update"],"permission":["create","index","view"],"userGroup":["view","create","delete","update"],"settingtype":["view","create","delete","update"],"setting":["view","create","delete","update"],"dashboard":["view","create","delete","update"],"questionari":["view","create","delete","update"],"district":["view","create","delete","update"],"module":["index","create","delete","update","view","findAll"],"zone":["view","create","delete","update"],"ward":["view","create","delete","update"],"questionnairemapping":["view","create","delete","update"],"convenience":["view","create","delete","update"],"surveyquestion":["view","create","delete","update"],"emailTemplateManagement":["view","create","delete","update"],"category":["index","create","update","delete","view","bulkUpdate","usersecondarycategory"],"accesslogs":["view","create","delete","update"],"menu":["index","create","update","delete","view","bulkUpdate"],"sub-category":["index","create","update","delete","view","bulkUpdate"],"passion":["index","create","update","view","bulkUpdate","delete"],"Passion":["index","create","update","delete","view","bulkUpdate"],"usergroup":["bulkUpdate","index","create","view","update","delete"],"customers":["index","create","update","delete","view","bulkUpdate"],"customer":[],"userpassion":["index","create","update","delete","view","userpassionrating","userpssiongroup","deleteuserpssiongroup","getuserpssiongroup"],"package":["index","create","update","delete","view"],"action":["index","create","update","delete","view"],"cmspage":["index","create","update","delete","view","bulkUpdate"],"pushnotification":["index","create","update","delete","view","bulkUpdate"],"brands":["index","create","update","delete","view","bulkUpdate"],"establishmentsMenu":["index","create","update","delete","view","bulkUpdate"],"establishments":["index","create","update","delete","view","bulkUpdate"],"liquors":["index","create","update","delete","view","bulkUpdate"],"establishmentsOffers":["index","create","update","delete","view","bulkUpdate"],"usersFavourites":["index","create","update","delete","view","bulkUpdate"],"establishmentsPic":["index","create","update","delete","view","bulkUpdate"],"establishmentsOpeningHours":["index","create","update","delete","view","bulkUpdate"],"usersLoginHistory":["index","create","update","delete","view","bulkUpdate"],"usersVarification":["index","create","update","delete","view","bulkUpdate"],"usersNotifications":["index","create","update","delete","view","bulkUpdate"],"userLiquors":["index","create","update","delete","view","bulkUpdate"],"usersPurchases":["index","create","update","delete","view","bulkUpdate"],"userBrands":["index","create","update","delete","view","bulkUpdate"]}',
                'status':'1',
                'createdAt':'2020-08-19 09:22:46',
                'updatedAt':'2021-02-25 06:58:08',
                'id':'1'
            });
        }
        var recordCount = await User.findAll();
        if(recordCount.length <= 0) {
            await User.create({  
                'firstname':'Super',
                'lastname':'Admin',
                'email':'admin@admin.com',        
                'password':'$2a$10$9K530.E1gRVUX//7HSn0fusbGepUEQM3mXRyZPZeUMIqtKiTuwlXS',
                'phone_number':'+919725449288',
                'status':'1',
                'usergroupId':'1',
                'createdAt':'2020-08-19 00:00:00',
                'updatedAt':'2021-02-19 06:38:06',    
            });
        }
    })();
};