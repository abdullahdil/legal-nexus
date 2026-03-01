try {
    console.log('Loading User...');
    require('./src/models/User');
    console.log('User loaded.');

    console.log('Loading Case...');
    require('./src/models/Case');
    console.log('Case loaded.');
} catch (e) {
    console.error(e);
}
