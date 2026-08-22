import { Language, SampleCode } from '../types';

export const DEFAULT_CODE_BY_LANGUAGE: Record<Language, string> = {
  python: `x = 10
y = 20
if x < y:
    print("x is smaller")
    z = x + y
    if z > 15:
        print("z is large")`,
  javascript: `let x = 10;
let y = 20;
if (x < y) {
    console.log("x is smaller");
    let z = x + y;
    if (z > 15) {
        console.log("z is large");
    }
}`,
  typescript: `const x: number = 10;
const y: number = 20;
if (x < y) {
    console.log("x is smaller");
    const z: number = x + y;
    if (z > 15) {
        console.log("z is large");
    }
}`,
  java: `public class Main {
    public static void main(String[] args) {
        int x = 10;
        int y = 20;
        if (x < y) {
            System.out.println("x is smaller");
            int z = x + y;
            if (z > 15) {
                System.out.println("z is large");
            }
        }
    }
}`,
  cpp: `#include <iostream>

int main() {
    int x = 10;
    int y = 20;
    if (x < y) {
        std::cout << "x is smaller" << std::endl;
        int z = x + y;
        if (z > 15) {
            std::cout << "z is large" << std::endl;
        }
    }
    return 0;
}`,
  go: `package main

import "fmt"

func main() {
    x := 10
    y := 20
    if x < y {
        fmt.Println("x is smaller")
        z := x + y
        if z > 15 {
            fmt.Println("z is large")
        }
    }
}`,
  rust: `fn main() {
    let x = 10;
    let y = 20;
    if x < y {
        println!("x is smaller");
        let z = x + y;
        if z > 15 {
            println!("z is large");
        }
    }
}`,
  php: `<?php
$x = 10;
$y = 20;
if ($x < $y) {
    echo "x is smaller\\n";
    $z = $x + $y;
    if ($z > 15) {
        echo "z is large\\n";
    }
}`,
  ruby: `x = 10
y = 20
if x < y
  puts "x is smaller"
  z = x + y
  if z > 15
    puts "z is large"
  end
end`,
  csharp: `using System;

class Program {
    static void Main() {
        int x = 10;
        int y = 20;
        if (x < y) {
            Console.WriteLine("x is smaller");
            int z = x + y;
            if (z > 15) {
                Console.WriteLine("z is large");
            }
        }
    }
}`,
  swift: `let x = 10
let y = 20
if x < y {
    print("x is smaller")
    let z = x + y
    if z > 15 {
        print("z is large")
    }
}`,
  kotlin: `fun main() {
    val x = 10
    val y = 20
    if (x < y) {
        println("x is smaller")
        val z = x + y
        if (z > 15) {
            println("z is large")
        }
    }
}`,
};

export const SAMPLE_CODES: SampleCode[] = [
  {
    id: 'python-video-demo',
    title: 'Python Branch & Variable Flow',
    language: 'python',
    badge: 'Logic & Missing Else',
    flaws_description: 'Unused variable calculation and missing alternative branch handling for large z conditions.',
    code: `x = 10
y = 20
if x < y:
    print("x is smaller")
    z = x + y
    if z > 15:
        print("z is large")`
  },
  {
    id: 'python-auth-db',
    title: 'Python User Auth & Data Fetching',
    language: 'python',
    badge: 'SQLi & Resource Leak',
    flaws_description: 'SQL injection vulnerability, unclosed database connection, raw password comparison, O(N²) list search.',
    code: `import sqlite3
import hashlib

def authenticate_and_get_user_records(username, password, search_tag):
    conn = sqlite3.connect('app_database.db')
    cursor = conn.cursor()
    
    query = f"SELECT id, password_hash, role FROM users WHERE username = '{username}'"
    cursor.execute(query)
    user = cursor.fetchone()
    
    if not user:
        return None
        
    user_id, stored_hash, role = user
    
    if hashlib.md5(password.encode()).hexdigest() != stored_hash:
        return "Invalid credentials"
        
    cursor.execute("SELECT id, title, tags, content FROM user_documents")
    all_docs = cursor.fetchall()
    
    matching_docs = []
    for doc in all_docs:
        doc_tags = doc[2].split(',')
        for t in doc_tags:
            if t.strip() == search_tag:
                if doc not in matching_docs:
                    matching_docs.append(doc)
                    
    return {"user_id": user_id, "role": role, "documents": matching_docs}`
  },
  {
    id: 'javascript-api-handler',
    title: 'JavaScript / Node Express User Handler',
    language: 'javascript',
    badge: 'Async Bugs & Prototype Pollution',
    flaws_description: 'Missing error boundaries in async handler, unvalidated req.body merged directly, unhandled promise rejections, memory leak via global cache.',
    code: `const express = require('express');
const app = express();
app.use(express.json());

const requestLogs = [];

app.post('/api/profile/update', async (req, res) => {
    const { userId, profileData, roleOverride } = req.body;
    
    const user = await database.findUser(userId);
    if (!user) {
        res.status(404).json({ error: "User not found" });
    }
    
    Object.assign(user, profileData);
    if (roleOverride) {
        user.role = roleOverride;
    }
    
    requestLogs.push({ time: new Date(), ip: req.ip, data: req.body });
    await database.saveUser(user);
    
    res.json({ success: true, updatedUser: user });
});`
  },
  {
    id: 'typescript-cart-checkout',
    title: 'TypeScript E-Commerce Cart Logic',
    language: 'typescript',
    badge: 'Floating Point & Type Any',
    flaws_description: 'Floating point rounding errors in price calculation, abuse of any types, race conditions in discount codes, mutation of original state.',
    code: `interface Item {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export class CheckoutManager {
  private activeDiscounts: any = {};

  constructor(discounts: any) {
    this.activeDiscounts = discounts;
  }

  public applyTaxesAndDiscounts(cartItems: Item[], couponCode: string): any {
    let total = 0;
    
    for (let i = 0; i <= cartItems.length; i++) {
      const item = cartItems[i];
      if (!item) continue;
      total += (item.price * item.quantity);
    }
    
    if (this.activeDiscounts[couponCode]) {
      const discountPercentage = this.activeDiscounts[couponCode].percent;
      total = total - (total * (discountPercentage / 100));
    }
    
    const finalWithTax = total * 1.0825; 
    return {
      subtotal: total,
      finalTotal: finalWithTax,
      itemCount: cartItems.length
    };
  }
}`
  },
  {
    id: 'cpp-buffer-pointer',
    title: 'C++ File Parser & Buffer Handling',
    language: 'cpp',
    badge: 'Buffer Overflow & Memory Leak',
    flaws_description: 'Dangerous strcpy buffer overflow, manual memory allocation without delete (memory leak), dangling pointer return.',
    code: `#include <iostream>
#include <cstring>
#include <fstream>

struct FileRecord {
    char filename[32];
    char* contentBuffer;
    int size;
};

FileRecord* loadConfigFile(const char* filepath) {
    FileRecord* record = new FileRecord();
    strcpy(record->filename, filepath);
    
    std::ifstream file(filepath, std::ios::binary | std::ios::ate);
    if (!file.is_open()) {
        std::cerr << "Failed to open config file" << std::endl;
        return nullptr;
    }
    
    std::streamsize size = file.tellg();
    file.seekg(0, std::ios::beg);
    
    record->size = (int)size;
    record->contentBuffer = new char[size];
    
    file.read(record->contentBuffer, size);
    file.close();
    
    return record;
}`
  }
];
