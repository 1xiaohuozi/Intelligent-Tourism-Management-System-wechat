// 云函数入口文件
const cloud = require('wx-server-sdk')
cloud.init()
const db = cloud.database()

// 云函数入口函数
exports.main = async (event, context) => {
  try {
    const { id } = event;
    // 查询指定 id 的数据
    const result = await db.collection('zyzl_nearbylist').doc(id).get();
    return result.data;
  } catch (err) {
    console.error('Error while searching nearby:', err);
    return { error: err };
  }
}
