async function testAPI() {
    const baseURL = 'http://localhost:3000';
    let token = '';

    console.log('--- STARTING AUTH API TESTS ---');

    const email = `user_${Date.now()}@test.com`; // Unique email every run
    const password = 'password123';
    const adminEmail = 'admin@test.com';

    // 1. REGISTER
    console.log(`\n1. Registering new user (${email})...`);
    const regRes = await fetch(`${baseURL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    console.log('Result:', await regRes.json());

    // Register Admin if not exists (might fail if already exists, that's fine)
    await fetch(`${baseURL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, password: password })
    });


    // 2. LOGIN (USER)
    console.log(`\n2. Logging in as User...`);
    const loginRes = await fetch(`${baseURL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    const loginData = await loginRes.json();
    token = loginData.token;
    console.log('Login Successful! Token received.');

    // 3. GET TASKS (Protected)
    console.log('\n3. Fetching Tasks with Token...');
    const getRes = await fetch(`${baseURL}/tasks`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    if (getRes.status === 200) {
        const tasks = await getRes.json();
        console.log(`Access Granted. Found ${tasks.length} tasks.`);
    } else {
        console.log('Access Denied:', await getRes.json());
    }

    // 4. POST TASK (Protected)
    console.log(`\n4. Adding new task...`);
    const postRes = await fetch(`${baseURL}/tasks`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ title: 'Learn Auth' })
    });
    const task = await postRes.json();
    console.log('Task Created:', task);


    // 5. DELETE TASK (User vs Admin)
    console.log(`\n5. User trying to delete task ${task.id} (Should Fail)...`);
    const failDel = await fetch(`${baseURL}/tasks/${task.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
    });
    console.log('Result:', await failDel.json());

    // LOGIN AS ADMIN
    console.log(`\n6. Logging in as Admin & Deleting...`);
    const adminLogin = await fetch(`${baseURL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: adminEmail, password })
    });
    const adminToken = (await adminLogin.json()).token;

    const successDel = await fetch(`${baseURL}/tasks/${task.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    console.log('Result:', await successDel.json());

    console.log('\n--- TESTS COMPLETED ---');
}

testAPI();
