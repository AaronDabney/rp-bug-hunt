const fdk = require('@fnproject/fdk');
const common = require('oci-common');
const os = require('oci-objectstorage');

fdk.handle(function(input){

  let name = 'World';
  if (input.name) {
    name = input.name;
  }

  const provider = new common.ResourcePrincipalAuthenticationDetailsProvider();

  const client = new os.ObjectStorageClient({
    authenticationDetailsProvider: provider
  });

  console.log('\nInside Node Hello World function')
  return {'message': 'Hello ' + name}
})


