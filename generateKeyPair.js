/**
 * This module will generate a public and private keypair and save to current directory
 *
 * Make sure to save the private key elsewhere after generated!
 */
function genKeyPair() {
    // Generates an object where the keys are stored in properties `privateKey` and `publicKey`
    var keyPair = require('crypto').generateKeyPairSync('rsa', {
        modulusLength: 4096,
        publicKeyEncoding: {
            type: 'pkcs1',
            format: 'pem'
        },
        privateKeyEncoding: {
            type: 'pkcs1',
            format: 'pem'
        }
    });
    // Create the public key file
    require('fs').writeFileSync(__dirname + '/id_rsa_pub.pem', keyPair.publicKey);
    // Create the private key file
    require('fs').writeFileSync(__dirname + '/id_rsa_priv.pem', keyPair.privateKey);
}
// Generate the keypair
genKeyPair();
