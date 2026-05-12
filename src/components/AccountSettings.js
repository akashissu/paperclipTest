import React from 'react';

function AccountSettings() {
  return (
    <div className="account-settings">
      <h2>Account Settings</h2>
      <form>
        <label>Name:</label>
        <input type="text" name="name" /><br />
        <label>Email:</label>
        <input type="email" name="email" /><br />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default AccountSettings;