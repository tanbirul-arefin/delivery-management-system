const { ObjectId } = require('mongodb');

class ParcelModel {
  constructor(db) {
    this.collection = db.collection('parcels');
  }

  async createParcel(parcelData) {
    const newParcel = {
      ...parcelData,
      createdAt: new Date(),
      updatedAt: new Date(),
      status: 'pending_quote'
    };
    const result = await this.collection.insertOne(newParcel);
    return { _id: result.insertedId, ...newParcel };
  }

  async getParcelById(id) {
    return await this.collection.findOne({ _id: new ObjectId(id) });
  }

  async getParcelsByUserId(userId) {
    return await this.collection.find({ userId: new ObjectId(userId) }).toArray();
  }

  async updateParcel(id, updateData) {
    const result = await this.collection.updateOne(
      { _id: new ObjectId(id) },
      { $set: { ...updateData, updatedAt: new Date() } }
    );
    return result;
  }

  async acceptQuote(id) {
    return await this.updateParcel(id, { status: 'accepted' });
  }

  async getAllParcels(filter = {}) {
    return await this.collection.find(filter).toArray();
  }
}

module.exports = ParcelModel;
