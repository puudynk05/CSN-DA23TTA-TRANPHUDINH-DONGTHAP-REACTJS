require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Blog = require('../models/Blog');
const Place = require('../models/Place');
const Comment = require('../models/Comment');

const displayData = async () => {
  try {
    await connectDB();

    console.log('\n📊 ===== DỮ LIỆU TRONG MONGODB =====\n');

    // Hiển thị Users
    const users = await User.find().select('-password').lean();
    console.log(`👥 USERS (${users.length}):`);
    users.forEach((user, index) => {
      console.log(`\n${index + 1}. ${user.name}`);
      console.log(`   Email: ${user.email}`);
      console.log(`   Role: ${user.role}`);
      console.log(`   Location: ${user.location || 'N/A'}`);
      console.log(`   Bio: ${user.bio || 'N/A'}`);
      console.log(`   Saved Places: ${user.savedPlaces?.length || 0}`);
      console.log(`   Favorite Blogs: ${user.favoriteBlogs?.length || 0}`);
    });

    // Hiển thị Places
    const places = await Place.find().lean();
    console.log(`\n\n📍 PLACES (${places.length}):`);
    places.forEach((place, index) => {
      console.log(`\n${index + 1}. ${place.name}`);
      console.log(`   Category: ${place.category}`);
      console.log(`   District: ${place.district}`);
      console.log(`   Address: ${place.address}`);
      console.log(`   Ticket Price: ${place.ticketPrice}`);
      console.log(`   Best Time: ${place.bestTime}`);
    });

    // Hiển thị Blogs
    const blogs = await Blog.find().populate('author', 'name email').lean();
    console.log(`\n\n📝 BLOGS (${blogs.length}):`);
    blogs.forEach((blog, index) => {
      console.log(`\n${index + 1}. ${blog.title}`);
      console.log(`   Author: ${blog.author?.name || 'N/A'}`);
      console.log(`   Status: ${blog.status}`);
      console.log(`   Published: ${blog.publishedAt ? new Date(blog.publishedAt).toLocaleDateString('vi-VN') : 'N/A'}`);
      console.log(`   Reading Time: ${blog.readingTime} phút`);
      console.log(`   Featured: ${blog.featured ? 'Yes' : 'No'}`);
      console.log(`   Tags: ${blog.tags?.join(', ') || 'N/A'}`);
    });

    // Hiển thị Comments
    const comments = await Comment.find()
      .populate('user', 'name email')
      .populate('blog', 'title')
      .lean();
    console.log(`\n\n💬 COMMENTS (${comments.length}):`);
    comments.forEach((comment, index) => {
      console.log(`\n${index + 1}. Blog: ${comment.blog?.title || 'N/A'}`);
      console.log(`   User: ${comment.user?.name || 'N/A'}`);
      console.log(`   Content: ${comment.content.substring(0, 100)}${comment.content.length > 100 ? '...' : ''}`);
      console.log(`   Status: ${comment.status}`);
    });

    // Thống kê tổng quan
    console.log('\n\n📈 ===== THỐNG KÊ TỔNG QUAN =====');
    console.log(`   Total Users: ${users.length}`);
    console.log(`   Total Places: ${places.length}`);
    console.log(`   Total Blogs: ${blogs.length}`);
    console.log(`   Total Comments: ${comments.length}`);
    
    const adminCount = users.filter(u => u.role === 'admin').length;
    const userCount = users.filter(u => u.role === 'user').length;
    console.log(`   - Admin Users: ${adminCount}`);
    console.log(`   - Regular Users: ${userCount}`);
    
    const publishedBlogs = blogs.filter(b => b.status === 'published').length;
    console.log(`   - Published Blogs: ${publishedBlogs}`);
    
    const visibleComments = comments.filter(c => c.status === 'visible').length;
    console.log(`   - Visible Comments: ${visibleComments}`);

    console.log('\n✅ Hiển thị dữ liệu thành công!\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi hiển thị dữ liệu', error);
    process.exit(1);
  }
};

displayData();

